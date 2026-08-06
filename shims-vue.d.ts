declare module '*.vue' {
  import Vue from 'vue'

  export default Vue
}

declare module '*.png' {
  const src: string
  export default src
}

declare module '*.jpg' {
  const src: string
  export default src
}

declare module '*.jpeg' {
  const src: string
  export default src
}

declare module '*.svg' {
  const src: string
  export default src
}

declare module '*.scss' {
  const content: { [className: string]: string }
  export default content
}
