import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Лабораторные Печи',
    description: 'Высокоточные печи для лабораторных исследований и термической обработки образцов.',
    imageUrl: 'https://picsum.photos/id/20/800/600', 
    category: 'Laboratory',
    features: ['До 1600°C', 'Компактные размеры', 'Точный контроль']
  },
  {
    id: '2',
    title: 'Сервисное Обслуживание',
    description: 'Полный спектр услуг по ремонту, диагностике и модернизации термического оборудования.',
    imageUrl: 'https://picsum.photos/id/1/800/600', 
    category: 'Service',
    features: ['Диагностика', 'Запчасти', '24/7 Поддержка']
  },
  {
    id: '3',
    title: 'Промышленные Печи',
    description: 'Масштабные решения для тяжелой промышленности и серийного производства.',
    imageUrl: 'https://picsum.photos/id/60/800/600', 
    category: 'Industrial',
    features: ['Большой объем', 'Автоматизация', 'Высокая мощность']
  },
  {
    id: '4',
    title: 'Туннельные Печи',
    description: 'Печи непрерывного действия для конвейерных линий и массового производства.',
    imageUrl: 'https://picsum.photos/id/119/800/600', 
    category: 'Production',
    features: ['Конвейерный тип', 'Равномерный нагрев', 'Энергоэффективность']
  },
  {
    id: '5',
    title: 'Высокотемпературные Печи',
    description: 'Специализированное оборудование для работы в экстремальных температурных режимах.',
    imageUrl: 'https://picsum.photos/id/180/800/600', 
    category: 'High-Temp',
    features: ['Свыше 2000°C', 'Вакуумная среда', 'Керамическая изоляция']
  },
];