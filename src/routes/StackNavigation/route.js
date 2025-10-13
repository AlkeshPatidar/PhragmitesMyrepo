import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Splash1 from '../../screens/Splash/Onboarding';
import Login from '../../screens/Auth/Login';

import OtpScreen from '../../screens/Auth/OtpScreen';

import SplashScreen from '../../screens/Splash/SplashScreen';

import LocationPermissionScreen from '../../screens/Auth/LocationPermission';
import EmployeeHomeScreen from '../../screens/Employee/Home/EmployeeHome';
import TabNavigation from '../TabNavigation.js/TabNavigation';
import OrderManagement from '../../screens/Employee/OrderManagement/OrderManagement';
import CreateSubmitOrder from '../../screens/Employee/OrderManagement/CreateSubmitOrder';
import TaskDetails from '../../screens/Employee/EmployeeTaskAssigned/TaskDetail';
import ClockIn from '../../screens/Employee/Attendance/ClockIn';
import TabNavigationManager from '../TabNavigation.js/TabManager';
import ManagerTaskDetails from '../../screens/Manager/ManagerTask/ManagerTaskDetail';
import Notification from '../../screens/Notification/Notification';
import AllEmployees from '../../screens/Manager/Employees/AllEmployees';
import AllMyTasks from '../../screens/Employee/EmployeeTaskAssigned/AllmyTasks';
import CreateTask from '../../screens/Employee/EmployeeTaskAssigned/CreateTask';
import EmployeeDetail from '../../screens/Manager/Employees/EmployeeDetail';
import AddEmployee from '../../screens/Manager/Employees/AddEmployee';
import AddUpdateTask from '../../screens/Manager/Employees/AddUpdateEmployeeTask';
import EditProfile from '../../screens/Profile/EditProfile';
import FAQHelpScreen from '../../screens/StaticScreens/Faq';
// import HomeScreen from '../../screens/Home/Home';
// import ProductDetail from '../../screens/Home/ProductDetail';
// import CartScreen from '../../screens/Cart/Cart';
// import CheckoutSummary from '../../screens/Cart/ChekoutSummary';
// import PaymentMethodScreen from '../../screens/Cart/Payment';
// import SucessScreen from '../../screens/Cart/Sucess';
// import TabNavigation from '../TabNavigation.js/TabNavigation';
// import TermsAndConditionsScreen from '../../screens/StaticScreens/TermsAndCondition';
// import PrivacyPolicyScreen from '../../screens/StaticScreens/PrivacyPolicy';
// import EditProfile from '../../screens/Profile/EditProfile';
// import AddressDetailsPage from '../../screens/Profile/AddressDetial';
// import AppearancePage from '../../screens/Profile/Appereances';
// import MyOrdersPage from '../../screens/Orders/Orders';
// import OrderDetailsPage from '../../screens/Orders/OrderDetials';
// import OrderTrackingScreen from '../../screens/Orders/TrackOrder';
// import CategoryProducts from '../../screens/Category/CategoriesProducts';




const Stack = createNativeStackNavigator();





const StackNavigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: '#000' },
        }}
        initialRouteName="SplashScreen">

        <Stack.Screen name={'SplashScreen'} component={SplashScreen} />
        <Stack.Screen name={'Onboarding'} component={Splash1} />
        <Stack.Screen name={'Login'} component={Login} />
        <Stack.Screen name={'Otpscreen'} component={OtpScreen} />
        <Stack.Screen name={'LocationPermissionScreen'} component={LocationPermissionScreen} />

        <Stack.Screen name={'EmployeeHomeScreen'} component={EmployeeHomeScreen} />
        <Stack.Screen name={'EmployeeTab'} component={TabNavigation} />
        <Stack.Screen name={'OrderManagement'} component={OrderManagement} />
        <Stack.Screen name={'CreateSubmitOrder'} component={CreateSubmitOrder} />
        <Stack.Screen name={'TaskDetails'} component={TaskDetails} />
        <Stack.Screen name={'ClockIn'} component={ClockIn} />

        <Stack.Screen name={'TabNavigationManager'} component={TabNavigationManager} />

        <Stack.Screen name={'ManagerTaskDetails'} component={ManagerTaskDetails} />
        <Stack.Screen name={'Notification'} component={Notification} />
        <Stack.Screen name={'AllEmployees'} component={AllEmployees} />
        <Stack.Screen name={'EmployeeDetail'} component={EmployeeDetail} />
        <Stack.Screen name={'AddEmployee'} component={AddEmployee} />
        <Stack.Screen name={'AddUpdateTask'} component={AddUpdateTask} />

        <Stack.Screen name={'EditProfile'} component={EditProfile} />
        <Stack.Screen name={'FAQHelpScreen'} component={FAQHelpScreen} />




        

        <Stack.Screen name={'AllTasks'} component={AllMyTasks} />
        <Stack.Screen name={'CreateTask'} component={CreateTask} />


        
















        {/* <Stack.Screen name={'Home'} component={HomeScreen} />
        <Stack.Screen name={'ProductDetail'} component={ProductDetail} />
        <Stack.Screen name={'CartScreen'} component={CartScreen} />
        <Stack.Screen name={'CheckoutSummary'} component={CheckoutSummary} />
        <Stack.Screen name={'PaymentMethodScreen'} component={PaymentMethodScreen} />
        <Stack.Screen name={'SucessScreen'} component={SucessScreen} />
        <Stack.Screen name={'TermsAndcondition'} component={TermsAndConditionsScreen} />
        <Stack.Screen name={'PrivacyPolicy'} component={PrivacyPolicyScreen} />
        <Stack.Screen name={'EditProfile'} component={EditProfile} />
        <Stack.Screen name={'AddressDetailsPage'} component={AddressDetailsPage} />
        <Stack.Screen name={'AppearancePage'} component={AppearancePage} />
        <Stack.Screen name={'MyOrdersPage'} component={MyOrdersPage} />
        <Stack.Screen name={'OrderDetailsPage'} component={OrderDetailsPage} />
        <Stack.Screen name={'OrderTrackingScreen'} component={OrderTrackingScreen} />
        <Stack.Screen name={'CategoryProducts'} component={CategoryProducts} /> */}












      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default StackNavigation;
