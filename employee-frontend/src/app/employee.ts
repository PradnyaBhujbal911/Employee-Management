
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})
export class EmployeeService {

    private apiUrl = 'http://localhost:8080/api/employees';

    constructor(private http: HttpClient) { }

    getAllEmployees() {
        return this.http.get<any[]>(this.apiUrl);
    }

    getEmployeeById(id: number) {
        return this.http.get<any>(`${this.apiUrl}/${id}`);
    }

    addEmployee(employee: any) {
        return this.http.post(this.apiUrl, employee, { responseType: 'text' });
    }

    deleteEmployee(id: number) {
        return this.http.delete(`${this.apiUrl}/${id}`, {
            responseType: 'text'
        });
    }

    updateEmployee(id: number, employee: any) {
        return this.http.put(`${this.apiUrl}/${id}`, employee);
    }
}
