class Enemigo {
  constructor() {
    this.x = 20;          // arranca visible en pantalla
    this.y = 150;
    this.destino = 20;    // hasta dónde tiene que llegar
    this.velocidad = 1;   // más lento que el jugador (que va a 2)

    this.contador = 0;
  }

  acercarse() {
    // cada choque del jugador lo acerca 150 px
    this.destino = this.destino + 150;
  }

  // CAMBIO: método nuevo
  atrapar(jugador) {
    // va hasta donde está el jugador y se le pone encima
    this.destino = jugador.x + 10;
    this.velocidad = 4;   // corre más rápido para alcanzarlo
  }

  mover() {
    if (this.x < this.destino) {
      this.x = this.x + this.velocidad;
    }

    this.contador = this.contador + 0.1;
    if (this.contador >= imagenesEnemigo.length) {
      this.contador = 0;
    }
  }

  seguir(jugador) {
    this.y = jugador.y;
  }

  dibujar() {
    image(imagenesEnemigo[int(this.contador)], this.x, this.y + 10, 80, 80);
  }
}
