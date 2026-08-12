import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Landing } from './components/landing/landing';
import { Auth } from './components/auth/auth';
import { Register } from './components/register/register';
import { Profile } from './components/profile/profile';
import { Cart } from './components/cart/cart';
import { ProductDetails } from './components/product-details/product-details';
import { ShopPage } from './components/shop-page/shop-page';
import { NewArrivalsPage } from './components/new-arrivals-page/new-arrivals-page';
import { CollectionsPage } from './components/collections-page/collections-page';
import { AboutPage } from './components/about-page/about-page';
import { authGuard } from './guards/auth.guard';

const routes: Routes = [
  { path: '', component: Landing },
  { path: 'login', component: Auth },
  { path: 'register', component: Register },
  { path: 'profile', component: Profile, canActivate: [authGuard] },
  { path: 'cart', component: Cart, canActivate: [authGuard] },
  { path: 'product/:id', component: ProductDetails },
  { path: 'shop', component: ShopPage },
  { path: 'new-arrivals', component: NewArrivalsPage },
  { path: 'collections', component: CollectionsPage },
  { path: 'about', component: AboutPage },
  { path: '**', redirectTo: '', pathMatch: 'full' },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      scrollPositionRestoration: 'disabled',
      anchorScrolling: 'disabled',
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
