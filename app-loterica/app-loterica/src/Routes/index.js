import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';

// Importação das páginas
import Lotofacil from '../Pages/Lotofacil';
import Lotomania from '../Pages/Lotomania';
import Mega from '../Pages/Mega';
import Quina from '../Pages/Quina';
import Welcome from '../Pages/Welcome';

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

function DrawerNavigator() {
  return (
    <Drawer.Navigator initialRouteName="Lotofacil">
      <Drawer.Screen name="Lotofacil" component={Lotofacil} />
      <Drawer.Screen name="Lotomania" component={Lotomania} />
      <Drawer.Screen name="Mega" component={Mega} />
      <Drawer.Screen name="Quina" component={Quina} />
    </Drawer.Navigator>
  );
}

export default function Routes() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Welcome" component={Welcome} />
      <Stack.Screen
        name="Drawer"
        component={DrawerNavigator}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
