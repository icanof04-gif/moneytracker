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
    { id: 'salary', name: 'Nómina', type: 'income', color: 'success', chartColor: '#198754', icon: Briefcase },
    { id: 'extra-work', name: 'Trabajo extra', type: 'income', color: 'primary', chartColor: '#0d6efd', icon: Wallet },
    { id: 'scholarship', name: 'Becas', type: 'income', color: 'info', chartColor: '#0dcaf0', icon: GraduationCap },
    { id: 'gifts', name: 'Regalos', type: 'income', color: 'warning', chartColor: '#ffc107', icon: Gift },
    { id: 'investments', name: 'Inversiones', type: 'income', color: 'secondary', chartColor: '#6c757d', icon: TrendingUp },
    { id: 'other-income', name: 'Otros ingresos', type: 'income', color: 'dark', chartColor: '#212529', icon: CircleDollarSign },
  ],
  expense: [
    { id: 'food', name: 'Alimentación', type: 'expense', color: 'warning', chartColor: '#e76f51', icon: ShoppingBasket },
    { id: 'transport', name: 'Transporte', type: 'expense', color: 'primary', chartColor: '#277da1', icon: Bus },
    { id: 'housing', name: 'Vivienda', type: 'expense', color: 'secondary', chartColor: '#8d6e63', icon: House },
    { id: 'leisure', name: 'Ocio', type: 'expense', color: 'info', chartColor: '#9b5de5', icon: Film },
    { id: 'health', name: 'Salud', type: 'expense', color: 'danger', chartColor: '#f94144', icon: Heart },
    { id: 'education', name: 'Educación', type: 'expense', color: 'success', chartColor: '#577590', icon: BookOpen },
    { id: 'shopping', name: 'Compras', type: 'expense', color: 'primary', chartColor: '#f8961e', icon: ShoppingBag },
    { id: 'subscriptions', name: 'Suscripciones', type: 'expense', color: 'secondary', chartColor: '#4361ee', icon: Repeat },
    { id: 'utilities', name: 'Servicios', type: 'expense', color: 'dark', chartColor: '#6c757d', icon: Plug },
    { id: 'other-expense', name: 'Otros gastos', type: 'light', chartColor: '#adb5bd', icon: MoreHorizontal },
  ],
}

export const ALL_TRANSACTION_CATEGORIES = [
  ...TRANSACTION_CATEGORIES.income,
  ...TRANSACTION_CATEGORIES.expense,
]

export function getTransactionCategory(categoryId) {
  return ALL_TRANSACTION_CATEGORIES.find((category) => category.id === categoryId)
}
