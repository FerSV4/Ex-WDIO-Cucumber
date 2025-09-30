    Feature: Añadir empleado
    @AdicionEmpleado
    Scenario: Añadir nuevo empleado y verificar en la lista
        Given estoy logueado como administrador
Given estoy en la página de lista de empleados
When inicio el formulario para añadir un nuevo empleado
And relleno el formulario con nombre "Juan", apellido "Pérez" y id "12345"
And regreso a la lista de empleados
And busco el empleado por nombre "Juan Pérez"
Then debería ver el empleado en la lista
