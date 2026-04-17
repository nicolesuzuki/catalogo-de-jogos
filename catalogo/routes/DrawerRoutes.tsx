import { createDrawerNavigator } from "@react-navigation/drawer";
import Cadastro from "../screens/Cadastro";
import Catalogo from "../screens/Catalogo";
import Login from "../screens/Login";
import Sobre from "../screens/Sobre";

const Drawer = createDrawerNavigator();
export default function DrawerRoutes() {
    return (
        <Drawer.Navigator>
            <Drawer.Screen name="Catalogo de jogos" component={Catalogo}  />
            <Drawer.Screen name="Cadastro" component={Cadastro}  />
            <Drawer.Screen name="Login" component={Login}  />
            <Drawer.Screen name="Quem sou eu?" component={Sobre} />
        </Drawer.Navigator>
    );
}