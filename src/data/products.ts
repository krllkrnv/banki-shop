import venus from '@/assets/images/venus.jpg'
import lastSupper from '@/assets/images/last-supper.jpg'
import adam from '@/assets/images/adam.jpg'
import anatomy from '@/assets/images/anatomy.jpg'
import { Product } from '@/types/product'

export const products: Product[] = [
  {
    id: 'venus',
    title: '«Рождение Венеры»',
    artist: 'Сандро Боттичелли',
    description:
      'Картина Сандро Боттичелли, написанная около 1485 года. На ней богиня Венера рождается из морской пены и выходит на берег на раковине. Работа стала одним из символов эпохи Возрождения.',
    price: 1000000,
    oldPrice: 2000000,
    sold: false,
    defaultInCart: false,
    image: venus,
    images: [venus, lastSupper, adam],
  },
  {
    id: 'last-supper',
    title: '«Тайная вечеря»',
    artist: 'Леонардо да Винчи',
    description:
      'Фреска Леонардо да Винчи конца XV века. На ней изображена сцена последней трапезы Христа с апостолами. Композиция построена на перспективе и жестах персонажей.',
    price: 3000000,
    oldPrice: null,
    sold: false,
    defaultInCart: false,
    image: lastSupper,
    images: [lastSupper, venus, anatomy],
  },
  {
    id: 'adam',
    title: '«Сотворение Адама»',
    artist: 'Микеланджело',
    description:
      'Фрагмент росписи потолка Сикстинской капеллы. Микеланджело показывает момент, когда Бог передаёт жизнь Адаму. Жест протянутых рук стал одним из самых узнаваемых образов в искусстве.',
    price: 5000000,
    oldPrice: 6000000,
    sold: false,
    defaultInCart: true,
    image: adam,
    images: [adam, venus, lastSupper],
  },
  {
    id: 'anatomy',
    title: '«Урок анатомии»',
    artist: 'Рембрандт',
    description:
      'Картина Рембрандта 1632 года. На ней доктор Николас Тульп демонстрирует ученикам строение руки. Работа сочетает портретную группу и научный сюжет.',
    price: null,
    oldPrice: null,
    sold: true,
    defaultInCart: false,
    image: anatomy,
    images: [anatomy, adam, lastSupper],
  },
]

export function formatPrice(value: number): string {
  return `${value.toLocaleString('ru-RU').replace(/,/g, ' ')} $`
}
