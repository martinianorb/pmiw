class Jugador {
  constructor() {
    this.x = 150;
    this.xMax = 400;       // hasta acá avanza, después se queda quieto
    this.velocidad = 1;    // CAMBIO: antes era 2, ahora avanza más despacio
    this.y = 150;
    this.saltando = false;
    this.contador = 0;
    this.ft = 0;
  }

  mover() {
    // avanza hacia la derecha hasta llegar a xMax
    if (this.x < this.xMax) {
      this.x = this.x + this.velocidad;
    }

    this.ft = this.ft + 0.10;
    if (this.ft >= imagenesJugador.length) {
      this.ft = 0;
    }

    if (this.saltando == true) {
      this.contador = this.contador + 1;
      if (this.contador > 30) {
        this.saltando = false;
        this.contador = 0;
      }
    }
  }

  retroceder() {
    // cuando choca, lo tira hacia atrás
    this.x = this.x - 100;
    if (this.x < 0) {
      this.x = 0;
    }
  }

  saltar() {
    if (this.saltando == false) {
      this.saltando = true;
    }
  }

  irArriba() {
    if (this.y > 75) {
      this.y = this.y - 100;
    }
  }

  irAbajo() {
    if (this.y < 225) {
      this.y = this.y + 100;
    }
  }

  dibujar() {
    let img = imagenesJugador[int(this.ft)];

    noStroke();
    if (this.saltando == true) {
      fill(0, 0, 0, 80);
    } else {
      image(img, this.x, this.y, 100, 100);
    }
  }
}
