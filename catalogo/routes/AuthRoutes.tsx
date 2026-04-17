import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Login from "../screens/Login";
import Cadastro from "../screens/Cadastro";


const Stack = createNativeStackNavigator();

export default function AuthRoutes() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Login" component={Login} options={{ title:"" }} />
            <Stack.Screen name="Cadastro" component={Cadastro} options={{ title:"" }} />
        </Stack.Navigator>
    );
}