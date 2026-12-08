import { Service } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Defect, DefectStatus } from '../models/defect.model';
import { MOCK_DEFECTS } from '../data/mock-defect';

@Service()
export class DefectService {
    private readonly defectsSubject = new BehaviorSubject<Defect[]>(
        this.loadDefects()
    );

    readonly defects$ = this.defectsSubject.asObservable();

    updateDefectStatus(
        id:number,
        status: DefectStatus
    ):void {
        this.updateDefect(id, {status})
    }

    private loadDefects(): Defect[] {
        try {
            const savedDefects = localStorage.getItem('qualityhub-defects');
            if(savedDefects){
                return JSON.parse(savedDefects) as Defect[];
            }
        } catch (error) {
            console.error('Failed to load defects: ', error)
        }
        return MOCK_DEFECTS;
    }

    private saveDefects(defects:Defect[]):void {
        try {
            localStorage.setItem(
                'qualityhub-defects',
                JSON.stringify(defects)
            );
        } catch(error) {
            console.log('Failed to save defects: ', error)
        }
    }

    getDefectById(id:number):Defect | undefined {
        return this.defectsSubject.value.find(
            defect => defect.id === id
        );
    }

    createDefect (
        defect:Omit<Defect, 'id' |'createdAt'>
    ):void {
        const defects = this.defectsSubject.value;
        const newDefect: Defect = {
            ...defect, id:Math.max(0, ...defects.map(d=>d.id))+1,
            createdAt: new Date().toISOString()
        };
        this.saveDefects([...defects, newDefect])
    }

    updateDefect(
        id: number,
        changes: Partial<Omit<Defect, 'id' | 'createdAt'>>
        ): void {

        const updatedDefects =
            this.defectsSubject.value.map(defect =>
            defect.id === id
                ? { ...defect, ...changes }
                : defect
            );

        this.setDefects(updatedDefects);
    }

    deleteDefect(id: number): void {

    const updatedDefects =
        this.defectsSubject.value.filter(
        defect => defect.id !== id
        );

    this.setDefects(updatedDefects);
    }

    private setDefects(defects: Defect[]): void {
        this.defectsSubject.next(defects);
        this.saveDefects(defects);
    }
}
