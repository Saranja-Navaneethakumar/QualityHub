import { Routes } from '@angular/router';

export const routes: Routes = [

    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    },

    {
        path: 'dashboard',
        loadComponent: () =>
        import(
            './features/dashboard/pages/dashboard-page/dashboard-page'
        ).then(m => m.DashboardPage)
    },

    {
        path: 'defects',
        loadComponent: () =>
        import(
            './features/defects/pages/defects-page/defects-page'
        ).then(m => m.DefectsPage)
    },

    {
        path: 'defects/new',
        loadComponent: () =>
            import(
            './features/defects/pages/defect-form-page/defect-form-page'
            ).then(m => m.DefectFormPage)
    },

    {
        path: 'defects/:id/edit',
        loadComponent: () =>
            import(
            './features/defects/pages/defect-form-page/defect-form-page'
            ).then(m => m.DefectFormPage)
    },

    {
        path: 'defects/:id',
        loadComponent: () =>
        import(
            './features/defects/pages/defect-details-page/defect-details-page'
        ).then(m => m.DefectDetailsPage)
    },

    {
        path: 'projects',
        loadComponent: () =>
        import(
            './features/projects/pages/projects-page/projects-page'
        ).then(m => m.ProjectsPage)
    },

    {
        path: 'test-cases',
        loadComponent: () =>
        import(
            './features/test-cases/pages/test-case-page/test-case-page'
        ).then(m => m.TestCasePage)
    },

    {
        path: 'activity',
        loadComponent: () =>
        import(
            './features/activity/pages/activity-page/activity-page'
        ).then(m => m.ActivityPage)
    },

    {
        path: '**',
        loadComponent: () =>
        import(
            './shared/pages/not-found-page/not-found-page'
        ).then(m => m.NotFoundPage)
    }
];
