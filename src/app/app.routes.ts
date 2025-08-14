import { Routes } from '@angular/router';
import { TecnicosComponent } from './tablas/tecnicos/tecnicos.component';
import { MarcasComponent } from './tablas/marcas/marcas.component';
import { CargosComponent } from './tablas/cargos/cargos.component';
import { EstadosComponent } from './tablas/estados/estados.component';
import { EntidadComponent } from './tablas/entidad/entidad.component';
import { PedidosComponent } from './pedidos/pedidos.component';
import { ListadoPedidosComponent } from './pedidos/listado-pedidos/listado-pedidos.component';
import { EditarPedComponent } from './pedidos/editar-ped/editar-ped.component';
import { AuthComponent } from './auth/auth.component';
import { authGuard } from './guards/auth.guard';



export const routes: Routes = [
    { path: '', redirectTo: '/pedidos', pathMatch: 'full' },
    { path: 'marcas', component: MarcasComponent},
    { path: 'tecnicos', component: TecnicosComponent},
    { path: 'cargos', component: CargosComponent },
    { path: 'estados', component: EstadosComponent },
    { path: 'entidad', component: EntidadComponent },
    { path: 'listadoPedido', component: ListadoPedidosComponent },
    { path: 'pedidos', component: PedidosComponent},
    { path: 'editar-ped/:idPedido', component: EditarPedComponent},
    { path: 'login', component: AuthComponent },
]
