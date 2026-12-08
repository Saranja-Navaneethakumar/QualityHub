export type DefectSeverity = 
'Low' | 'Medium' | 'High' | 'Critical';

export type DefectStatus = 
'Open' | 'In Progress' | 'Resolved' | 'Closed';

export type SeverityFilter = DefectSeverity | 'All';

export type StatusFilter = DefectStatus | 'All';

export interface Defect {
    id: number;
    title: string;
    description: string;
    severity: DefectSeverity;
    status: DefectStatus;
    assignedTo: string;
    createdAt: string;
}

export interface DefectStatusChange {
    id:number;
    status: DefectStatus;
}