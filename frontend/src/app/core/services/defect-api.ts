import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Defect, DefectStatus, CreateDefectRequest, UpdateDefectRequest } from '../models/defect.model';
import { environment } from '../../../environments/environment';

@Service()
export class DefectApiService {
    private readonly http = inject(HttpClient);

    private readonly apiUrl = `${environment.apiUrl}/defects`;

    getAll():Observable<Defect[]> {
        return this.http.get<Defect[]>(this.apiUrl);
    }

    getById(id:number):Observable<Defect> {
        return this.http.get<Defect>(`${this.apiUrl}/${id}` );
    }

    create(request: CreateDefectRequest): Observable<Defect> {
        return this.http.post<Defect>(this.apiUrl,request);
    }

    update(id: number, request: UpdateDefectRequest): Observable<Defect> {
        return this.http.put<Defect>(`${this.apiUrl}/${id}`,request);
    }

    updateStatus(id: number, status: DefectStatus): Observable<Defect> {
        return this.http.patch<Defect>(`${this.apiUrl}/${id}/status`,{ status });
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
