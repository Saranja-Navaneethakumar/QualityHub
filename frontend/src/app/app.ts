import { Component} from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
// import { FormsModule } from '@angular/forms';
// import { toSignal } from '@angular/core/rxjs-interop';
// import { DefectHighlight } from './shared/directives/defect-highlight';
// import { DefectAgePipe } from './shared/pipes/defect-age-pipe';
// import { DashboardStats } from './features/dashboard/components/dashboard-stats/dashboard-stats';
// import { DefectTable } from './features/defects/components/defect-table/defect-table';
// import { Defect, DefectStatus, DefectStatusChange, SeverityFilter, StatusFilter } from './core/models/defect.model';
// import { DefectFilter } from './features/defects/components/defect-filter/defect-filter';
// import { DefectService } from './core/services/defect-service';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {  
}
