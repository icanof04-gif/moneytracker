import {
  Briefcase,
  BookOpen,
  Bus,
  CircleDollarSign,
  Film,
  Gift,
  GraduationCap,
  Heart,
  House,
  MoreHorizontal,
  Plug,
  Repeat,
  ShoppingBag,
  ShoppingBasket,
  TrendingUp,
  Wallet,
} from 'lucide-react'

export const TRANSACTION_CATEGORIES = {
  income: [
    { id: 'salary', name: 'Nómina', type: 'income', color: 'success', icon: Briefcase },
    { id: 'extra-work', name: 'Trabajo extra', type: 'income', color: 'primary', icon: Wallet },
    { id: 'scholarship', name: 'Becas', type: 'income', color: 'info', icon: GraduationCap },
    { id: 'gifts', name: 'Regalos', type: 'income', color: 'warning', icon: Gift },
    { id: 'investments', name: 'Inversiones', type: 'income', color: 'secondary', icon: TrendingUp },
    { id: 'other-income', name: 'Otros ingresos', type: 'income', color: 'dark', icon: CircleDollarSign },
  ],
  expense: [
    { id: 'food', name: 'Alimentación', type: 'expense', color: 'warning', icon: ShoppingBasket },
    { id: 'transport', name: 'Transporte', type: 'expense', color: 'primary', icon: Bus },
    { id: 'housing', name: 'Vivienda', type: 'expense', color: 'secondary', icon: House },
    { id: 'leisure', name: 'Ocio', type: 'expense', color: 'info', icon: Film },
    { id: 'health', name: 'Salud', type: 'expense', color: 'danger', icon: Heart },
    { id: 'education', name: 'Educación', type: 'expense', color: 'success', icon: BookOpen },
    { id: 'shopping', name: 'Compras', type: 'expense', color: 'primary', icon: ShoppingBag },
    { id: 'subscriptions', name: 'Suscripciones', type: 'expense', color: 'secondary', icon: Repeat },
    { id: 'utilities', name: 'Servicios', type: 'expense', color: 'dark', icon: Plug },
    { id: 'other-expense', name: 'Otros gastos', type: 'expense', color: 'light', icon: MoreHorizontal },
  ],
}

export const ALL_TRANSACTION_CATEGORIES = [
  ...TRANSACTION_CATEGORIES.income,
  ...TRANSACTION_CATEGORIES.expense,
]

export function getTransactionCategory(categoryId) {
  return ALL_TRANSACTION_CATEGORIES.find((category) => category.id === categoryId)
}
