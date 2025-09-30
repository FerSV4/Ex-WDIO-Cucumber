Feature: Login básico

  Scenario: Login exitoso
    Given estoy en la página de login
    When ingreso las credenciales válidas
    Then debería ver el dashboard
