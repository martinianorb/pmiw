class Fondo {
  constructor() {
    this.colorVias = color(45, 45, 45, 170);
    this.x = 0;           // posición de la imagen, se va corriendo a la izquierda
    this.velocidad = 5;   // igual a la de los obstáculos
  }

  mover() {
    this.x = this.x - this.velocidad;

    // cuando la imagen se corrió un ancho entero, vuelve a empezar
    if (this.x <= -800) {
      this.x = 0;
    }
  }

  dibujar() {
    // dos imágenes pegadas, una al lado de la otra, para que no queden huecos
    image(imagenFondo, this.x, 0, 800, 400);
    image(imagenFondo, this.x + 800, 0, 800, 400);

    noStroke();
    fill(this.colorVias);
    rect(0, 50, 800, 300);

    stroke(200, 200, 200, 180);
    strokeWeight(2);

    line(0, 150, 800, 150);
    line(0, 250, 800, 250);

    line(0, 50, 800, 50);
    line(0, 350, 800, 350);
  }
}
