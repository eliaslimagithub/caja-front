import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthComponent } from './components/auth/auth.component';
import { UsuariosComponent } from './components/usuarios/usuarios.component';
import { TiendasComponent } from './components/tiendas/tiendas.component';
import { InventariosComponent } from './components/inventarios/inventarios.component';
import { PoliticasComponent } from './components/politicas/politicas.component';
import { VentasComponent } from './components/ventas/ventas.component';
import { ReportesComponent } from './components/reportes/reportes.component';
import { ProveedoresComponent } from './components/proveedores/proveedores.component';

const routes: Routes = [
      { path: '', component: AuthComponent },
      { path: 'usuarios', component: UsuariosComponent },
      { path: 'tiendas', component: TiendasComponent },
      { path: 'inventarios', component: InventariosComponent },
      { path: 'politicas', component: PoliticasComponent },
      { path: 'ventas', component: VentasComponent },
      { path: 'reportes', component: ReportesComponent },
      { path: 'proveedores', component: ProveedoresComponent }
    ];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
