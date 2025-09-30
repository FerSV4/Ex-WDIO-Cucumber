Feature: Añadir empleado con credenciales y login
@adicionlogin
  Scenario: Crear empleado, cerrar sesión y loguear con nuevo usuario
    Given estoy logueado como administrador
    And estoy en la página de lista de empleados
    When inicio el formulario para añadir un nuevo empleado con credenciales
    And relleno el formulario con nombre "María", apellido "Lopez", id "6789", usuario "mlopez" y contraseña "pass1234"
    When cierro sesión
    When inicio sesión con usuario "mlopez" y contraseña "pass1234"
    Then debería ver el dashboard
