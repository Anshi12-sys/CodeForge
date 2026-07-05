import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { io } from 'socket.io-client'
import { useAuth } from './AuthContext'

const SocketContext = createContext(null)

export function SocketProvider({ children }) {
  const { user } = useAuth()
  const socketRef = useRef(null)
  const [isConnected, setIsConnected] = useState(false)
  const [notifications, setNotifications] = useState([])

  useEffect(() => {
    if (!user) {
      if (socketRef.current) {
        socketRef.current.disconnect()
        socketRef.current = null
        setIsConnected(false)
      }
      return
    }

    const socket = io(import.meta.env.VITE_SOCKET_URL || '', {
      withCredentials: true,
      transports: ['websocket', 'polling'],
    })

    socketRef.current = socket

    socket.on('connect', () => setIsConnected(true))
    socket.on('disconnect', () => setIsConnected(false))
    socket.on('notification', (notification) => {
      setNotifications((prev) => [notification, ...prev.slice(0, 49)])
    })

    return () => {
      socket.disconnect()
    }
  }, [user])

  const emit = (event, data) => socketRef.current?.emit(event, data)
  const on = (event, handler) => {
    socketRef.current?.on(event, handler)
    return () => socketRef.current?.off(event, handler)
  }

  const clearNotification = (id) =>
    setNotifications((prev) => prev.filter((n) => n._id !== id))

  return (
    <SocketContext.Provider
      value={{ socket: socketRef.current, isConnected, emit, on, notifications, clearNotification }}
    >
      {children}
    </SocketContext.Provider>
  )
}

export const useSocket = () => {
  const ctx = useContext(SocketContext)
  if (!ctx) throw new Error('useSocket must be used within SocketProvider')
  return ctx
}
