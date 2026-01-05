// Interface: Define um contrato para uma classe seguir, sem implementação de métodos ou atributos.
// Usadas para definir regras sem implementação.
export interface HttpResponse {
  statusCode: number
  body: any
}

export interface HttpRequest {
  body?: any // opcional "?:" nem sempre uma request tem um body. O GET usa apenas dados do tipo params ou query string
}
