export default class Cl_controlador {
  constructor(modelo, vista) {
    this.modelo = modelo;
    this.vista = vista;
  }
  procesarCliente() {
    this.modelo.procesarCliente(this.vista.procesarCliente());
    this.vista.reportarCliente(
      this.modelo.montoTotalCambiado(),
      this.modelo.quedanDe10(),
      this.modelo.quedanDe20(),
      this.modelo.quedanDe50(),
      this.modelo.quedanDe100(),
    );
  }
  iniciarCasa(inicialDe10, inicialDe20, inicialDe50) {
    this.modelo.iniciaConDe10 = inicialDe10;
    this.modelo.iniciaConDe20 = inicialDe20;
    this.modelo.iniciaConDe50 = inicialDe50;
  }
}