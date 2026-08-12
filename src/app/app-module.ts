import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Landing } from './components/landing/landing';
import { LoadingScreen } from './components/loading-screen/loading-screen';
import { Navbar } from './components/navbar/navbar';
import { MobileMenu } from './components/mobile-menu/mobile-menu';
import { Hero } from './components/hero/hero';
import { AnnouncementBar } from './components/announcement-bar/announcement-bar';
import { CollectionSection } from './components/collection-section/collection-section';
import { CollectionCard } from './components/collection-card/collection-card';
import { ProductGrid } from './components/product-grid/product-grid';
import { ProductCard } from './components/product-card/product-card';
import { StyleSection } from './components/style-section/style-section';
import { NewArrivals } from './components/new-arrivals/new-arrivals';
import { PromoBanner } from './components/promo-banner/promo-banner';
import { Features } from './components/features/features';
import { Testimonials } from './components/testimonials/testimonials';
import { Lookbook } from './components/lookbook/lookbook';
import { Newsletter } from './components/newsletter/newsletter';
import { Footer } from './components/footer/footer';
import { ScrollToTop } from './components/scroll-to-top/scroll-to-top';
import { UiIcon } from './components/ui-icon/ui-icon';
import { RevealDirective } from './directives/reveal.directive';
import { Toast } from './components/toast/toast';
import { PageHero } from './components/page-hero/page-hero';
import { Profile } from './components/profile/profile';
import { Cart } from './components/cart/cart';
import { Like } from './components/like/like';
import { Auth } from './components/auth/auth';
import { Register } from './components/register/register';
import { ProductDetails } from './components/product-details/product-details';
import { ShopPage } from './components/shop-page/shop-page';
import { NewArrivalsPage } from './components/new-arrivals-page/new-arrivals-page';
import { CollectionsPage } from './components/collections-page/collections-page';
import { AboutPage } from './components/about-page/about-page';

@NgModule({
  declarations: [
    App,
    Landing,
    LoadingScreen,
    Navbar,
    MobileMenu,
    Hero,
    AnnouncementBar,
    CollectionSection,
    CollectionCard,
    ProductGrid,
    ProductCard,
    StyleSection,
    NewArrivals,
    PromoBanner,
    Features,
    Testimonials,
    Lookbook,
    Newsletter,
    Footer,
    ScrollToTop,
    UiIcon,
    RevealDirective,
    Toast,
    PageHero,
    Profile,
    Cart,
    Like,
    Auth,
    Register,
    ProductDetails,
    ShopPage,
    NewArrivalsPage,
    CollectionsPage,
    AboutPage,
  ],
  imports: [BrowserModule, FormsModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
