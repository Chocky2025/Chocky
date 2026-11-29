'use client'
import { useState } from 'react'
import { useCart } from '@/context/CartContext'

// Cambia este número por el tuyo (código de país sin + ni espacios, ej: 584121234567)
const WHATSAPP_NUMBER = '584125723545'

export default function CheckoutWhatsApp() {
  const { items, total, clearCart } = useCart()
  const [name, setName] = useState('')
  const [delivery, setDelivery] = useState('Delivery en la ciudad')
  const [payment, setPayment] = useState<'Zelle' | 'Pago Móvil' | 'Binance'>('Pago Móvil')
  const [address, setAddress] = useState('')

  const handleFinishOrder = (e: React.FormEvent) => {
    e.preventDefault()
    if (items.length === 0) return alert('Tu carrito está vacío')

    const listText = items
      .map(
        (item, index) =>
          `${index + 1}. *${item.title}* (Talla: ${item.size}) x${item.quantity} - $${(
            item.price * item.quantity
          ).toFixed(2)}`
      )
      .join('\n')

    const message = [
      `Hola! Quiero confirmar mi pedido:`,
      ``,
      listText,
      ``,
      `*Total a pagar:* $${total.toFixed(2)}`,
      `*Cliente:* ${name}`,
      `*Entrega:* ${delivery}`,
      address ? `*Dirección / Agencia:* ${address}` : '',
      `*Método de pago:* ${payment}`,
      ``,
      `Quedo atento(a) a los datos para realizar el pago.`,
    ]
      .filter(Boolean)
      .join('\n')

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    
    // Opcional: aquí podrías hacer un fetch('/api/orders', { method: 'POST', ... }) para guardar en BD
    
    clearCart()
    window.open(url, '_blank')
  }

  return (
    <form onSubmit={handleFinishOrder} className="space-y-4 p-6 border rounded-xl bg-white shadow-sm">
      <h2 className="text-xl font-bold">Finalizar Pedido</h2>

      <div>
        <label className="block text-sm font-medium mb-1">Nombre y Apellido</label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ej. María Pérez"
          className="w-full border rounded-lg p-2.5"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Método de entrega</label>
        <select
          value={delivery}
          onChange={(e) => setDelivery(e.target.value)}
          className="w-full border rounded-lg p-2.5"
        >
          <option value="Delivery en la ciudad">Delivery en la ciudad</option>
          <option value="Envío nacional (Zoom / MRW / Tealca)">Envío nacional (Zoom / MRW / Tealca)</option>
          <option value="Retiro personal">Retiro personal</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Dirección o agencia de envío</label>
        <input
          type="text"
          required
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Zona, calle o agencia de envíos"
          className="w-full border rounded-lg p-2.5"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Método de pago</label>
        <div className="grid grid-cols-3 gap-2">
          {(['Pago Móvil', 'Zelle', 'Binance'] as const).map((method) => (
            <button
              type="button"
              key={method}
              onClick={() => setPayment(method)}
              className={`py-2 px-3 rounded-lg border text-sm font-medium transition ${
                payment === method
                  ? 'bg-black text-white border-black'
                  : 'bg-gray-50 text-gray-800 hover:bg-gray-100'
              }`}
            >
              {method}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-2 border-t flex justify-between items-center font-bold text-lg">
        <span>Total:</span>
        <span>${total.toFixed(2)}</span>
      </div>

      <button
        type="submit"
        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition"
      >
        Finalizar Pedido por WhatsApp
      </button>
    </form>
  )
}