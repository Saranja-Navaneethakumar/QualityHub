import { computed, inject } from "@angular/core";
import { signalStore, withState, withComputed, withMethods, withHooks, patchState} from "@ngrx/signals";
import { rxMethod, RxMethod } from "@ngrx/signals/rxjs-interop";
import { Defect, DefectStatus, CreateDefectRequest, UpdateDefectRequest } from "../models/defect.model";
import { errorContext } from "rxjs/internal/util/errorContext";
import { pipe,  switchMap,  concatMap,  tap,  catchError,  finalize,  EMPTY } from 'rxjs';
import { DefectApiService } from "../services/defect-api";
import { firstValueFrom } from "rxjs";
import {  getHttpErrorMessage } from '../utils/http-error';

type DefectState = {
    defects: Defect[];
    loading: boolean;
    saving: boolean;
    error: string | null;
};

const initialState: DefectState = {
    defects: [],
    loading: false,
    saving: false,
    error: null
};

export const DefectStore = signalStore( //Creates a reactive state management service
    { providedIn: 'root' }, //Makes store available application wide
    withState(initialState), //Defines initial state
    withComputed(({defects}) => ({ //Defines derived reactive values / signals
        totalDefects: computed(()=> defects().length),
        openDefects: computed(()=> defects().filter(d=> d.status=== 'Open').length),
        inProgressDefects: computed(()=> defects().filter(d=> d.status=== 'In Progress').length),
        resolvedDefects: computed(()=> defects().filter(d=> d.status=== 'Resolved').length),
        closedDefects: computed(() => defects().filter(d => d.status === 'Closed').length),
        resolutionRate: computed(()=> {
            const total =  defects().length;
            const resolved = defects().filter(d=> d.status === 'Resolved').length;
            return total === 0 ? 0: resolved/total;
        }),
        hasCriticalDefects: computed(()=> defects().some(
            d=> d.severity === 'Critical' && d.status !== 'Resolved' && d.status !== 'Closed'
        ))
    })),
    withMethods((store, api = inject(DefectApiService))=> ({ //Defines operations that intercat with state

        loadDefects: rxMethod<void> ( // rxMethod - Connets method inputs to RxJs pipelines
            pipe(
                switchMap(()=> {
                    patchState(store, { //Patch State - update state
                        loading: true,
                        error: null
                    });
                    return api.getAll().pipe(
                        tap(defects => {
                            patchState(store, {defects});
                        }),
                        catchError(()=> {
                            patchState(store, {
                                error: 'Failed to load Defects'
                            });
                            return EMPTY;
                        }),
                        finalize(()=> {
                            patchState(store, {loading: false});
                        })
                    );
                })
            )
        ),
        // createDefect: rxMethod<CreateDefectRequest>(
        // pipe(
        //     concatMap(request => {
        //     patchState(store, {
        //         saving: true,
        //         error: null
        //     });

        //     return api.create(request).pipe(
        //         tap(defect => {
        //         patchState(store, state => ({
        //             defects: [defect, ...state.defects]
        //         }));
        //         }),
        //         catchError(() => {
        //         patchState(store, {
        //             error: 'Failed to create defect.'
        //         });

        //         return EMPTY;
        //         }),
        //         finalize(() => {
        //         patchState(store, { saving: false });
        //         })
        //     );
        //     })
        // )
        // ),
        // rxMethod for reactive operations but form submissions need to know 
        // whether operation is succeed or not before navigating to the defects page so use the different method
        async createDefect (request: CreateDefectRequest):Promise<boolean> {
            if(store.saving() || store.loading())
                return false;
            patchState(store, {saving:true, error:null});
            try {
                const defect = await firstValueFrom(
                    api.create(request)
                );
                patchState(store, state => ({
                    defects: [defect, ...state.defects]
                }));
                return true;
            } catch (error: unknown) {

                patchState(store, {
                    error: getHttpErrorMessage(error)
                });

                return false;

                } finally {
                patchState(store, {saving: false});
            }
        },

        async updateDefect(id: number, request: UpdateDefectRequest): Promise<boolean> {

            if (store.saving() || store.loading()) return false;

            patchState(store, {
                saving: true,
                error: null
            });

            try {
                const updatedDefect = await firstValueFrom(api.update(id, request));

                patchState(store, state => ({
                defects: state.defects.map(defect =>
                    defect.id === id ? updatedDefect : defect
                )
                }));

                return true;

            } catch (error: unknown) {

                patchState(store, {
                    error: getHttpErrorMessage(error)
                });

                return false;

                } finally {
                    patchState(store, {
                    saving: false
                    });
                }
        },

    updateDefectStatus: rxMethod<{id: number;status: DefectStatus;}>(
        pipe(
            concatMap(({ id, status }) => {
            patchState(store, {
                saving: true,
                error: null
            });

            return api.updateStatus(id, status).pipe(
                tap(updatedDefect => {
                patchState(store, state => ({
                    defects: state.defects.map(d =>
                    d.id === id ? updatedDefect : d
                    )
                }));
                }),
                catchError(() => {
                patchState(store, {
                    error: 'Failed to update status.'
                });

                return EMPTY;
                }),
                finalize(() => {
                patchState(store, { saving: false });
                })
            );
            })
        )
        ),

        async deleteDefect(id: number): Promise<boolean> {

            if (store.saving() || store.loading()) return false;

            patchState(store, {
                saving: true,
                error: null
            });

            try {
                await firstValueFrom(api.delete(id));

                patchState(store, state => ({
                defects: state.defects.filter(
                    defect => defect.id !== id
                )
                }));

                return true;

            } catch (error: unknown) {

                patchState(store, {
                    error: getHttpErrorMessage(error)
                });

                return false;

            } finally {
                patchState(store, {
                saving: false
                });
            }
        },

        clearError(): void {
            patchState(store, {error: null});
        }
    })),

    withHooks({ //Handles store lifecycle events
        onInit(store) {
            store.loadDefects();
        },
    })
);