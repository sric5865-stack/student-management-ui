import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { ToastContainerComponent } from './components/toast-container/toast-container';
import { StudentService } from './services/student.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, ToastContainerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly router = inject(Router);
  protected readonly studentService = inject(StudentService);

  protected readonly sidebarOpen = signal(false);
  protected readonly currentSection = signal('Dashboard');
  protected readonly currentDateLabel = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  constructor() {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.sidebarOpen.set(false);
        this.updateSectionTitle(event.urlAfterRedirects);
      });
    this.updateSectionTitle(this.router.url);
  }

  toggleSidebar(): void {
    this.sidebarOpen.update((open) => !open);
  }

  closeSidebar(): void {
    this.sidebarOpen.set(false);
  }

  private updateSectionTitle(url: string): void {
    if (url.startsWith('/students/new')) {
      this.currentSection.set('Add Student');
    } else if (/^\/students\/[^/]+\/edit/.test(url)) {
      this.currentSection.set('Edit Student');
    } else if (/^\/students\/[^/]+/.test(url)) {
      this.currentSection.set('Student Profile');
    } else if (url.startsWith('/students')) {
      this.currentSection.set('Students');
    } else {
      this.currentSection.set('Dashboard');
    }
  }
}
