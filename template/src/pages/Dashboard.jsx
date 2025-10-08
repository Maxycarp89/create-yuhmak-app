import React from 'react';
import StatCard from '../components/StatCard';
import Chart from '../components/Chart';
import DataTable from '../components/DataTable';
import Card from '../components/Card';

const Dashboard = () => {
  // Datos de ejemplo para las estadísticas
  const stats = [
    {
      title: 'Usuarios Totales',
      value: '2,543',
      change: '+12%',
      changeType: 'increase',
      icon: '👥',
      description: 'vs mes anterior'
    },
    {
      title: 'Ventas',
      value: '$45,231',
      change: '+8.2%',
      changeType: 'increase',
      icon: '💰',
      description: 'vs mes anterior'
    },
    {
      title: 'Productos',
      value: '1,234',
      change: '-2.1%',
      changeType: 'decrease',
      icon: '📦',
      description: 'vs mes anterior'
    },
    {
      title: 'Conversión',
      value: '3.24%',
      change: '+0.5%',
      changeType: 'increase',
      icon: '📈',
      description: 'vs mes anterior'
    }
  ];

  // Datos para gráficos
  const salesData = [
    { label: 'Ene', value: 4000 },
    { label: 'Feb', value: 3000 },
    { label: 'Mar', value: 5000 },
    { label: 'Abr', value: 4500 },
    { label: 'May', value: 6000 },
    { label: 'Jun', value: 5500 }
  ];

  const categoryData = [
    { label: 'Electrónicos', value: 35 },
    { label: 'Ropa', value: 25 },
    { label: 'Hogar', value: 20 },
    { label: 'Deportes', value: 15 },
    { label: 'Otros', value: 5 }
  ];

  // Datos para la tabla
  const recentUsers = [
    { id: 1, name: 'Juan Pérez', email: 'juan@email.com', role: 'Admin', status: 'Activo' },
    { id: 2, name: 'María García', email: 'maria@email.com', role: 'Usuario', status: 'Activo' },
    { id: 3, name: 'Carlos López', email: 'carlos@email.com', role: 'Editor', status: 'Inactivo' },
    { id: 4, name: 'Ana Martínez', email: 'ana@email.com', role: 'Usuario', status: 'Activo' },
    { id: 5, name: 'Luis Rodríguez', email: 'luis@email.com', role: 'Admin', status: 'Activo' }
  ];

  const userColumns = [
    { key: 'name', header: 'Nombre' },
    { key: 'email', header: 'Email' },
    { key: 'role', header: 'Rol' },
    { 
      key: 'status', 
      header: 'Estado',
      render: (status) => (
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
          status === 'Activo' 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          {status}
        </span>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Resumen general de tu aplicación
        </p>
      </div>

      {/* Estadísticas */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Gráficos y tablas */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Gráfico de ventas */}
        <Chart 
          title="Ventas Mensuales" 
          data={salesData} 
          type="bar" 
        />
        
        {/* Gráfico de categorías */}
        <Chart 
          title="Ventas por Categoría" 
          data={categoryData} 
          type="pie" 
        />
      </div>

      {/* Tabla de usuarios recientes */}
      <DataTable
        title="Usuarios Recientes"
        data={recentUsers}
        columns={userColumns}
        emptyMessage="No hay usuarios registrados"
      />

      {/* Actividad reciente */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Actividad Reciente</h3>
          <div className="space-y-4">
            {[
              { action: 'Nuevo usuario registrado', user: 'María García', time: 'Hace 2 minutos' },
              { action: 'Producto actualizado', user: 'Juan Pérez', time: 'Hace 15 minutos' },
              { action: 'Venta completada', user: 'Sistema', time: 'Hace 1 hora' },
              { action: 'Usuario eliminado', user: 'Admin', time: 'Hace 2 horas' }
            ].map((activity, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  <div className="h-8 w-8 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-primary-600 text-sm">📝</span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-500">por {activity.user} • {activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Acciones Rápidas</h3>
          <div className="space-y-3">
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">👤</span>
                <div>
                  <p className="font-medium text-gray-900">Agregar Usuario</p>
                  <p className="text-sm text-gray-500">Crear nuevo usuario en el sistema</p>
                </div>
              </div>
            </button>
            
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">📦</span>
                <div>
                  <p className="font-medium text-gray-900">Nuevo Producto</p>
                  <p className="text-sm text-gray-500">Agregar producto al catálogo</p>
                </div>
              </div>
            </button>
            
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">📊</span>
                <div>
                  <p className="font-medium text-gray-900">Generar Reporte</p>
                  <p className="text-sm text-gray-500">Crear reporte de ventas</p>
                </div>
              </div>
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;