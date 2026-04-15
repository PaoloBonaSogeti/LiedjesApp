import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="header">
      <div class="header-inner">
        <span class="brand">🎵 MyTestApp</span>

        <button
          class="hamburger"
          [attr.aria-expanded]="menuOpen()"
          aria-controls="main-nav"
          aria-label="Menu openen"
          (click)="menuOpen.set(!menuOpen())"
        >
          <span class="hamburger-line"></span>
          <span class="hamburger-line"></span>
          <span class="hamburger-line"></span>
        </button>

        <nav id="main-nav" aria-label="Hoofdmenu" [class.open]="menuOpen()">
          <ul>
            <li>
              <a routerLink="/liedjes" routerLinkActive="active" (click)="menuOpen.set(false)">Liedjes</a>
            </li>
            <li>
              <a routerLink="/genres" routerLinkActive="active" (click)="menuOpen.set(false)">Genres</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  `,
  styles: `
    .header {
      background: #2c3e50;
      color: #fff;
      position: sticky;
      top: 0;
      z-index: 100;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    }

    .header-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      max-width: 960px;
      margin: 0 auto;
      padding: 0 1rem;
      height: 56px;
    }

    .brand {
      font-size: 1.25rem;
      font-weight: 700;
      letter-spacing: 0.02em;
    }

    .hamburger {
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 5px;
      background: none;
      border: none;
      cursor: pointer;
      padding: 8px;
      border-radius: 4px;
    }

    .hamburger:focus-visible {
      outline: 2px solid #4a90d9;
      outline-offset: 2px;
    }

    .hamburger-line {
      display: block;
      width: 24px;
      height: 2px;
      background: #fff;
      border-radius: 2px;
      transition: transform 0.2s ease, opacity 0.2s ease;
    }

    nav ul {
      display: flex;
      gap: 0.25rem;
    }

    nav a {
      display: block;
      padding: 0.5rem 1rem;
      color: #ecf0f1;
      border-radius: 6px;
      font-weight: 500;
      transition: background 0.15s ease;
    }

    nav a.active {
      background: rgba(255, 255, 255, 0.15);
    }

    nav a:hover,
    nav a:focus-visible {
      background: rgba(255, 255, 255, 0.1);
    }

    @media (max-width: 767px) {
      nav {
        display: none;
        position: absolute;
        top: 56px;
        left: 0;
        right: 0;
        background: #2c3e50;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      }

      nav.open {
        display: block;
      }

      nav ul {
        flex-direction: column;
        padding: 0.5rem 0;
      }

      nav a {
        padding: 0.75rem 1.5rem;
        border-radius: 0;
      }

      nav a:hover,
      nav a:focus-visible {
        background: rgba(255, 255, 255, 0.08);
      }
    }

    @media (min-width: 768px) {
      .hamburger {
        display: none;
      }

      nav {
        display: flex !important;
      }
    }
  `,
})
export class Menu {
  readonly menuOpen = signal(false);
}
