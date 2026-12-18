import {AfterViewInit, Component, ElementRef, HostListener, OnDestroy, OnInit} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {PortfolioSectionComponent} from '../../layout/components/portfolio-section/portfolio-section.component';
import {PortfolioDetailModalComponent} from '../../layout/components/portfolio-detail-modal/portfolio-detail-modal.component';
import {PortfolioProjectViewModel} from '../../services/portfolio.mapper';
import {PortfolioSignalService} from '../../services/portfolio.signal';
import {HeroArtComponent} from './hero-art.component';

@Component({
  selector: 'app-home',
  imports: [FormsModule, HeroArtComponent, PortfolioSectionComponent, PortfolioDetailModalComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  readonly navigation = [
    {id: 'list-item-1', label: 'Home'},
    {id: 'list-item-5', label: 'Work'},
    {id: 'list-item-3', label: 'Expertise'},
    {id: 'list-item-ai', label: 'AI'},
    {id: 'list-item-2', label: 'About'}
  ];
  readonly expertise = [
    {title: 'Full-stack development', detail: 'I build web and mobile products, from the first screen to the APIs behind it. My work ranges from merchant ordering and HR software to internal tools for operations teams.'},
    {title: 'Technical leadership & project management', detail: 'I turn business priorities into a release plan, break down the work with engineers, and review architecture and code. When scope changes, I bring the trade-offs back to the people making the decision.'},
    {title: 'Product strategy & solution design', detail: 'When a team knows the problem but not what to build, I propose features, compare technical options and help decide what to try first.'},
    {title: 'Payments & partner integrations', detail: 'I work directly with business and technical teams at partner companies to agree on payment flows, connect systems and plan joint releases.'}
  ];
  readonly experience = [
    ['Youtap', 'Tech Dev Section Head', 'Aug 2021 – Present'],
    ['PT. People Intelligence Indonesia', 'Senior Software Developer / Supervisor', 'Jan 2019 – Aug 2021'],
    ['Visionet Data International', 'Software Developer', 'Dec 2017 – Dec 2018'],
    ['CV. Sakral Technology', 'Developer / Lead', 'Jan 2017 – Dec 2018'],
    ['Jasa Web Malang', 'Software Developer', 'Feb 2016 – Dec 2017']
  ];
  readonly credentials = [
    {
      title: 'AI Fluency for small businesses',
      issuer: 'Anthropic',
      issued: 'May 2026',
      icon: 'fa-store',
      url: 'https://academy.claude.com/verify/ce9681b3ab595c4083ff64ca7dfc6ddf'
    },
    {
      title: 'AI Fluency: Framework and foundations',
      issuer: 'Anthropic',
      issued: 'May 2026',
      icon: 'fa-compass',
      url: 'https://academy.claude.com/verify/0e262a35b1fd0d992da0d7f1059e3dad'
    },
    {
      title: 'Claude Code in action',
      issuer: 'Anthropic',
      issued: 'May 2026',
      icon: 'fa-code',
      url: 'https://academy.claude.com/verify/f90181d3b07fc34bf7b90fc80d1229f3'
    }
  ];
  readonly cv = 'assets/img/all-images/hero/tomy-krisna-resume-2024.pdf';
  readonly email = 'tommykrisna7@gmail.com';
  readonly year = new Date().getFullYear();
  readonly strands = Array.from({length: 26}, (_, index) => index);
  light = localStorage.getItem('theme') === 'light';
  menuOpen = false;
  active = 'list-item-1';
  project: PortfolioProjectViewModel | null = null;
  message = '';
  private reveal?: IntersectionObserver;
  private returnFocus: HTMLElement | null = null;
  private previousOverflow = '';

  constructor(public portfolio: PortfolioSignalService, private host: ElementRef<HTMLElement>) {}

  ngOnInit() {
    this.loadWork();
  }

  loadWork() {
    // The service exposes the loading and error states in the template.
    this.portfolio.getPortfolio().catch(() => undefined);
  }

  ngAfterViewInit() {
    const root = this.host.nativeElement;
    if (!CSS.supports('animation-timeline: view()')) {
      this.reveal = new IntersectionObserver(entries => {
        for (const entry of entries) {
          entry.target.classList.toggle('entered', entry.isIntersecting);
        }
      });
      root.querySelectorAll('[data-reveal], .job, details').forEach(el => this.reveal?.observe(el));
    }
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  updateSection() {
    const marker = window.innerHeight * 0.35;
    const sections = this.host.nativeElement.querySelectorAll<HTMLElement>('main > section[id]');
    let active = 'list-item-1';
    for (const section of sections) {
      if (section.getBoundingClientRect().top > marker) break;
      active = section.id;
    }
    this.active = active;
  }

  @HostListener('document:keydown.escape')
  closeMenu() {
    this.menuOpen = false;
  }

  toggleTheme() {
    this.light = !this.light;
    localStorage.setItem('theme', this.light ? 'light' : 'dark');
  }

  openProject(project: PortfolioProjectViewModel) {
    this.returnFocus = document.activeElement as HTMLElement;
    this.previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    this.project = project;
  }

  closeProject() {
    if (!this.project) return;
    this.project = null;
    document.body.style.overflow = this.previousOverflow;
    this.returnFocus?.focus({preventScroll: true});
  }

  compose() {
    window.location.href = `mailto:${this.email}?subject=Project%20inquiry&body=${encodeURIComponent(this.message)}`;
  }

  ngOnDestroy() {
    this.reveal?.disconnect();
    this.portfolio.destroy();
    this.closeProject();
  }
}
