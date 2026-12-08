import { computed} from "@angular/core";
import { signalStore, withState, withComputed, withMethods, patchState} from "@ngrx/signals";
import { Defect } from "../models/defect.model";
import { errorContext } from "rxjs/internal/util/errorContext";

type DefectState = {
    defects: Defect[];
    loading: boolean;
    error: string | null;
};

const initialState: DefectState = {
    defects: [],
    loading: false,
    error: null
};

export const DefectStore = signalStore( //Creates an ijectible store)
    { providedIn: 'root' }, //Shares on root store instance
    withState(initialState), //Defines initial state
    withComputed(({defects}) => ({ //Defines derives reactive values
        totalDefects: computed(()=> defects().length),
        openDefects: computed(()=> defects().filter(d=> d.status=== 'Open').length),
        inProgressDefects: computed(()=> defects().filter(d=> d.status=== 'In Progress').length),
        resolvedDefects: computed(()=> defects().filter(d=> d.status=== 'Resolved').length),
        resolutionRate: computed(()=> {
            const total =  defects().length;
            const resolved = defects().filter(d=> d.status === 'Resolved').length;
            return total === 0 ? 0: resolved/total;
        })
    })),
    withMethods(store=> ({ //operations on store
        setDefects(defects: Defect[]): void {
            patchState(store, {defects}); //Update  the store state
        },

        setLoading(loading: boolean): void {
            patchState(store, {loading});
        },

        setErroe(error: string | null): void {
            patchState(store, {error})
        }
    }))
)