export default {
  // EmployeEndpoints
  employeeLogin: '/api/employee/Login',
  getEmployeProfile: '/api/employee/GetEmployeeProfile',
  getEmployeeNotification:'/api/employee/GetAllNotification',
  employeeEditProfile:'/api/employee/UpdateProfile',
  getAllEmployeeTask:'/api/employee/GetMyAllTask',
  getEmployeeTaskDetail:'/api/employee/GetATask',

  getEmployeeAllOrder:'/api/employee/GetMyOrder',
  getEmployeePendingOrder:'/api/employee/GetMyNotPickedOrder',
  getEmployeeIntransitOrder:'/api/employee/GetMyInTransitOrder',
  getEmployeeDeliverdedOrder:'/api/employee/GetMyDeliveredOrder',
  markInTransit:'/api/employee/MakeOrderInTransit',
  markDelivered:'/api/employee/MakeOrderDelivered',
  submitOrder:'/api/employee/SubmitOrder',
  getAnalytics:'/api/employee/GetWorkingPeriod?year=2025',
  getEmployeeReport:'/api/employee/GetWeeklyReportFromAttendance?month=10&year=2025',

  getEmployeeProgressTask:'/api/employee/GetAllMyInProgressTask',
  getEmployeePendingTask:'/api/employee/GetAllMyPendingTask',
  getEmployeeCompletedTask:'/api/employee/GetAllMyCompletedTask',
  MarkNotificationsAsRead:'/api/manager/MarkNotificationsAsRead',

  




  //  ManagerEndpoints
  managerLogin: '/api/manager/Login',
  getManagerProfile: '/api/manager/GetProfile',
  getManagerNotification:'/api/manager/GetAllNotification',
  getManagerTask:'/api/manager/GetAllMyTask',
  getAllManagersEmployees:'/api/manager/GetAllMyEmployee',
  getAEmployeeTask:'/api/manager/GetAEmployeeAllTask',
  addEmployee:'/api/manager/AddEmployee',
  updateEmployee:'/api/manager/UpdateEmployee',
  getManagerTaskDetail:'/api/manager/GetATask',
  addEmployeeTask:'/api/manager/AddEmployeeTask',
  updateEmployeeTask:'/api/manager/UpdateTask',
  deleteTask:'/api/manager/DeleteTask',
  managerEditProfile:'/api/manager/UpdateProfile',
    MarkEmployeeNotificationsAsRead:'/api/employee/MarkNotificationsAsRead',






}
