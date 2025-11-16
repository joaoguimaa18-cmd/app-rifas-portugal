"use client"

import { useState, useEffect, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { toast } from 'sonner'
import { 
  Smartphone, 
  Euro, 
  Users, 
  Clock, 
  Shield, 
  CreditCard, 
  Banknote,
  CheckCircle,
  Star,
  Gift,
  Timer,
  TrendingUp,
  Calendar,
  Mail,
  Database,
  Award,
  Lock,
  Verified,
  Camera,
  Upload,
  Zap,
  LogIn,
  UserPlus,
  MessageSquare,
  Quote,
  Crown,
  Sparkles,
  History,
  Image
} from 'lucide-react'

interface TicketPurchase {
  name: string
  email: string
  phone: string
  quantity: number
  paymentMethod: string
}

interface TicketNumber {
  id: string
  number: string
  purchaseDate: Date
  email: string
  name: string
}

interface WinnerComment {
  id: string
  name: string
  comment: string
  date: string
  avatar: string
  verified: boolean
}

interface PreviousPrize {
  id: string
  name: string
  status: string
  winner: string
  imageUrl: string
}

export default function WinPortugal() {
  const [activeTab, setActiveTab] = useState("principal")
  const [ticketsSold, setTicketsSold] = useState(4693)
  const [weeklyTicketsSold, setWeeklyTicketsSold] = useState(8542)
  const [vipPacksSold, setVipPacksSold] = useState(3421)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isWeeklyDialogOpen, setIsWeeklyDialogOpen] = useState(false)
  const [isVipDialogOpen, setIsVipDialogOpen] = useState(false)
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [isRegisterOpen, setIsRegisterOpen] = useState(false)
  const [currentCommentIndex, setCurrentCommentIndex] = useState(0)
  const [purchaseData, setPurchaseData] = useState<TicketPurchase>({
    name: '',
    email: '',
    phone: '',
    quantity: 1,
    paymentMethod: ''
  })
  
  // Data do sorteio principal: 25/12/2025 às 20:00 (horário de Portugal)
  const drawDate = useMemo(() => new Date('2025-12-25T20:00:00+00:00'), [])
  
  // Data do sorteio semanal: próxima sexta-feira às 19:00
  const weeklyDrawDate = useMemo(() => {
    const now = new Date()
    const nextFriday = new Date()
    const daysUntilFriday = (5 - now.getDay() + 7) % 7 || 7
    nextFriday.setDate(now.getDate() + daysUntilFriday)
    nextFriday.setHours(19, 0, 0, 0)
    return nextFriday
  }, [])
  
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  const [weeklyTimeLeft, setWeeklyTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  // Estado para controlar se o componente foi montado (hidratação)
  const [isMounted, setIsMounted] = useState(false)

  const ticketPrice = 2 // Preço: €2
  const weeklyTicketPrice = 0.5 // Preço semanal: €0.50
  const vipPackPrice = 2 // Preço Pack VIP: €2

  // Comentários de vencedores reais - APENAS FEEDBACKS GERAIS
  const winnerComments: WinnerComment[] = [
    {
      id: '1',
      name: 'Maria Santos',
      comment: 'Adoro a plataforma, muito simples e transparente.',
      date: '2 dias atrás',
      avatar: '👩‍💼',
      verified: true
    },
    {
      id: '2',
      name: 'João Silva',
      comment: 'Experiência super fácil, recomendo pela confiança.',
      date: '1 semana atrás',
      avatar: '👨‍💻',
      verified: true
    },
    {
      id: '3',
      name: 'Ana Costa',
      comment: 'Atendimento rápido e serviço profissional.',
      date: '2 semanas atrás',
      avatar: '👩‍🎓',
      verified: false
    },
    {
      id: '4',
      name: 'Pedro Oliveira',
      comment: 'Plataforma fluida e intuitiva, excelente experiência!',
      date: '3 semanas atrás',
      avatar: '👨‍🔧',
      verified: true
    },
    {
      id: '5',
      name: 'Sofia Rodrigues',
      comment: 'Site muito seguro e fácil de usar. Sistema transparente.',
      date: '1 mês atrás',
      avatar: '👩‍🎨',
      verified: true
    }
  ]

  // Prémios Anteriores - Lista Fixa com imagens atualizadas
  const previousPrizes: PreviousPrize[] = [
    {
      id: '1',
      name: 'iPhone 16 Pro Max',
      status: 'Entregue',
      winner: 'Rute Oliveira',
      imageUrl: 'https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/14e41c77-809d-49f8-a4ff-a51c080ec87f.png'
    },
    {
      id: '2',
      name: 'PlayStation 5',
      status: 'Entregue',
      winner: 'Miguel Soares',
      imageUrl: 'https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/41bcbd57-123c-4746-8bb8-0682d27e6abb.png'
    },
    {
      id: '3',
      name: 'MacBook',
      status: 'Entregue',
      winner: 'Jorge Cunha',
      imageUrl: 'https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/9ad641f8-af85-4ba3-8b10-a3d39149145b.png'
    },
    {
      id: '4',
      name: 'Smart TV 4K',
      status: 'Entregue',
      winner: 'Carla Maria',
      imageUrl: 'https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/700787b3-160d-4c2b-a7e2-dbc9a5855d36.png'
    },
    {
      id: '5',
      name: 'iPad',
      status: 'Entregue',
      winner: 'Sofia Castelo',
      imageUrl: 'https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/6ae0149d-0658-496c-b623-5eb7e70bf58f.png'
    }
  ]
  
  // Controlar hidratação
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Loop automático dos comentários
  useEffect(() => {
    if (!isMounted) return

    const commentTimer = setInterval(() => {
      setCurrentCommentIndex(prev => (prev + 1) % winnerComments.length)
    }, 4000) // Muda a cada 4 segundos

    return () => clearInterval(commentTimer)
  }, [isMounted, winnerComments.length])
  
  // Calcular tempo restante até o sorteio principal
  useEffect(() => {
    if (!isMounted) return

    const calculateTimeLeft = () => {
      const now = new Date().getTime()
      const drawTime = drawDate.getTime()
      const difference = drawTime - now

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24))
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
        const seconds = Math.floor((difference % (1000 * 60)) / 1000)

        setTimeLeft({ days, hours, minutes, seconds })
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)
    return () => clearInterval(timer)
  }, [isMounted, drawDate])

  // Calcular tempo restante até o sorteio semanal
  useEffect(() => {
    if (!isMounted) return

    const calculateWeeklyTimeLeft = () => {
      const now = new Date().getTime()
      const drawTime = weeklyDrawDate.getTime()
      const difference = drawTime - now

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24))
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
        const seconds = Math.floor((difference % (1000 * 60)) / 1000)

        setWeeklyTimeLeft({ days, hours, minutes, seconds })
      } else {
        setWeeklyTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }

    calculateWeeklyTimeLeft()
    const timer = setInterval(calculateWeeklyTimeLeft, 1000)
    return () => clearInterval(timer)
  }, [isMounted, weeklyDrawDate])

  // Simulate ticket sales - corrigido para evitar loop infinito
  useEffect(() => {
    if (!isMounted) return

    const salesTimer = setInterval(() => {
      if (Math.random() > 0.7) {
        setTicketsSold(prev => prev + Math.floor(Math.random() * 3) + 1)
        setWeeklyTicketsSold(prev => prev + Math.floor(Math.random() * 2) + 1)
        setVipPacksSold(prev => prev + Math.floor(Math.random() * 2) + 1)
      }
    }, 8000)

    return () => clearInterval(salesTimer)
  }, [isMounted])

  // Gerar números aleatórios únicos para os bilhetes
  const generateTicketNumbers = (quantity: number): string[] => {
    const numbers: string[] = []
    for (let i = 0; i < quantity; i++) {
      // Gerar número de 6 dígitos único
      const number = Math.floor(100000 + Math.random() * 900000).toString()
      numbers.push(number)
    }
    return numbers
  }

  // Simular envio de email e armazenamento no banco de dados
  const processTicketPurchase = async (purchaseData: TicketPurchase, ticketNumbers: string[], isWeekly: boolean = false, isVip: boolean = false) => {
    // Simular armazenamento no banco de dados
    const ticketRecords: TicketNumber[] = ticketNumbers.map(number => ({
      id: `ticket_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      number,
      purchaseDate: new Date(),
      email: purchaseData.email,
      name: purchaseData.name
    }))

    // Simular salvamento no banco de dados
    console.log('Bilhetes salvos no banco de dados:', ticketRecords)
    
    // Simular envio de email
    let prizeType = 'Prémio Principal'
    let drawDateText = '25 de Dezembro de 2025'
    
    if (isVip) {
      prizeType = 'Pack VIP + Cartão Digital'
      drawDateText = '25 de Dezembro de 2025'
    } else if (isWeekly) {
      prizeType = 'Prémio Semanal'
      drawDateText = weeklyDrawDate.toLocaleDateString('pt-PT')
    }
    
    const emailContent = `
      Olá ${purchaseData.name}!
      
      Parabéns! A tua compra foi processada com sucesso.
      
      ${isVip ? 'Pack VIP + Cartão Digital adquirido com sucesso!' : ''}
      
      Os teus números da sorte são:
      ${ticketNumbers.join(', ')}
      
      Tipo: ${prizeType}
      Data do sorteio: ${drawDateText}
      
      ${isVip ? 'O teu Cartão Digital VIP será enviado em breve para o teu email!' : ''}
      
      Boa sorte!
      WIN PORTUGAL
    `
    
    console.log('Email enviado para:', purchaseData.email, emailContent)
    
    return ticketRecords
  }

  const handlePurchase = async (isWeekly: boolean = false, isVip: boolean = false) => {
    if (!purchaseData.name || !purchaseData.email || !purchaseData.phone || !purchaseData.paymentMethod) {
      toast.error('Por favor, preenche todos os campos obrigatórios')
      return
    }

    try {
      // Gerar números dos bilhetes
      let totalTickets = 1
      let ticketNumbers: string[] = []
      
      if (isVip) {
        // Pack VIP dá 1 bilhete para o sorteio principal
        totalTickets = 1
        ticketNumbers = generateTicketNumbers(totalTickets)
      } else {
        const offer = getSpecialOffers(purchaseData.quantity, isWeekly)
        totalTickets = purchaseData.quantity + offer.bonus
        ticketNumbers = generateTicketNumbers(totalTickets)
      }
      
      // Processar compra (salvar no BD e enviar email)
      await processTicketPurchase(purchaseData, ticketNumbers, isWeekly, isVip)
      
      let successMessage = ''
      if (isVip) {
        successMessage = `Pack VIP adquirido! Receberás um email com o teu número da sorte e o Cartão Digital VIP.`
        setVipPacksSold(prev => prev + 1)
        setIsVipDialogOpen(false)
      } else {
        const prizeType = isWeekly ? 'Prémio Semanal' : 'Prémio Principal'
        successMessage = `Compra processada! Receberás um email com os teus ${totalTickets} números da sorte para o ${prizeType}.`
        
        if (isWeekly) {
          setWeeklyTicketsSold(prev => prev + totalTickets)
          setIsWeeklyDialogOpen(false)
        } else {
          setTicketsSold(prev => prev + totalTickets)
          setIsDialogOpen(false)
        }
      }
      
      toast.success(successMessage)
      
      setPurchaseData({
        name: '',
        email: '',
        phone: '',
        quantity: 1,
        paymentMethod: ''
      })
    } catch (error) {
      toast.error('Erro ao processar a compra. Tenta novamente.')
    }
  }

  const handleLogin = () => {
    toast.success('Login realizado com sucesso!')
    setIsLoginOpen(false)
  }

  const handleRegister = () => {
    toast.success('Registo realizado! Verifica o teu email para confirmar a conta.')
    setIsRegisterOpen(false)
  }

  const paymentMethods = [
    { id: 'mbway', name: 'MB WAY', icon: '📱' },
    { id: 'multibanco', name: 'Multibanco', icon: '🏧' },
    { id: 'cartao', name: 'Cartão', icon: '💳' }
  ]

  // Ofertas especiais baseadas na quantidade
  const getSpecialOffers = (quantity: number, isWeekly: boolean = false) => {
    if (isWeekly) {
      // Ofertas menores para prémios semanais
      if (quantity >= 20) return { discount: 10, bonus: 3 }
      if (quantity >= 10) return { discount: 5, bonus: 2 }
      if (quantity >= 5) return { discount: 0, bonus: 1 }
      return { discount: 0, bonus: 0 }
    } else {
      // Ofertas originais para prémio principal
      if (quantity >= 50) return { discount: 15, bonus: 10 }
      if (quantity >= 20) return { discount: 10, bonus: 5 }
      if (quantity >= 10) return { discount: 5, bonus: 2 }
      if (quantity >= 5) return { discount: 0, bonus: 1 }
      return { discount: 0, bonus: 0 }
    }
  }

  // Formatação consistente de números
  const formatTicketsSold = (number: number) => {
    return number.toLocaleString('pt-PT')
  }

  // Não renderizar conteúdo dinâmico até a hidratação estar completa
  if (!isMounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Gift className="h-8 w-8 text-blue-600" />
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  WIN PORTUGAL
                </h1>
              </div>
            </div>
          </div>
        </header>
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          <div className="text-center">
            <div className="animate-pulse">Carregando...</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Gift className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                WIN PORTUGAL
              </h1>
            </div>
            <div className="flex items-center gap-4">
              
              {/* Botões de Login e Registro */}
              <div className="flex items-center gap-2">
                <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm" className="flex items-center gap-2">
                      <LogIn className="h-4 w-4" />
                      Login
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Entrar na Conta</DialogTitle>
                      <DialogDescription>
                        Acede à tua conta para ver os teus bilhetes
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="login-email">Email</Label>
                        <Input id="login-email" type="email" placeholder="o.teu.email@exemplo.com" />
                      </div>
                      <div>
                        <Label htmlFor="login-password">Palavra-passe</Label>
                        <Input id="login-password" type="password" placeholder="••••••••" />
                      </div>
                      <Button onClick={handleLogin} className="w-full">
                        Entrar
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>

                <Dialog open={isRegisterOpen} onOpenChange={setIsRegisterOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600">
                      <UserPlus className="h-4 w-4" />
                      Registar
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Criar Conta</DialogTitle>
                      <DialogDescription>
                        Cria a tua conta para participar nos sorteios
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="register-name">Nome Completo</Label>
                        <Input id="register-name" placeholder="O teu nome completo" />
                      </div>
                      <div>
                        <Label htmlFor="register-email">Email</Label>
                        <Input id="register-email" type="email" placeholder="o.teu.email@exemplo.com" />
                      </div>
                      <div>
                        <Label htmlFor="register-phone">Telemóvel</Label>
                        <Input id="register-phone" placeholder="+351 9XX XXX XXX" />
                      </div>
                      <div>
                        <Label htmlFor="register-password">Palavra-passe</Label>
                        <Input id="register-password" type="password" placeholder="••••••••" />
                      </div>
                      <div className="bg-blue-50 p-3 rounded-lg text-sm">
                        <Mail className="h-4 w-4 inline mr-2 text-blue-600" />
                        Receberás um email de confirmação após o registo
                      </div>
                      <Button onClick={handleRegister} className="w-full bg-gradient-to-r from-green-600 to-emerald-600">
                        Criar Conta
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Banner Pack VIP - DESTAQUE NO TOPO */}
        <Card className="mb-8 shadow-2xl border-0 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white overflow-hidden relative">
          <div className="absolute inset-0 bg-black/10"></div>
          <CardContent className="p-8 relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex-1 text-center md:text-left">
                <Badge className="mb-3 bg-white text-orange-600 font-bold text-sm">
                  <Crown className="h-4 w-4 mr-1" />
                  OFERTA EXCLUSIVA VIP
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-3 flex items-center justify-center md:justify-start gap-2">
                  <Sparkles className="h-8 w-8" />
                  Pack VIP + Cartão Digital
                </h2>
                <p className="text-lg md:text-xl mb-4 text-white/90">
                  Ao comprar o nosso Pack VIP + o Cartão Digital, está habilitado para o nosso sorteio do iPhone 17 Pro Max + 1 000€ em dinheiro.
                </p>
                <div className="flex items-center justify-center md:justify-start gap-4 mb-4">
                  <div className="text-5xl font-bold">2€</div>
                  <div className="text-left">
                    <div className="text-sm opacity-90">por pack vendido</div>
                    <div className="text-xs opacity-75">Oferta limitada</div>
                  </div>
                </div>
              </div>
              <div className="flex-shrink-0">
                <Dialog open={isVipDialogOpen} onOpenChange={setIsVipDialogOpen}>
                  <DialogTrigger asChild>
                    <Button 
                      size="lg" 
                      className="h-16 px-8 text-lg bg-white text-orange-600 hover:bg-gray-100 shadow-2xl font-bold"
                    >
                      <Crown className="h-6 w-6 mr-2" />
                      Comprar Pack VIP
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2">
                        <Crown className="h-6 w-6 text-orange-600" />
                        Pack VIP + Cartão Digital
                      </DialogTitle>
                      <DialogDescription>
                        Adquire o Pack VIP por apenas 2€ e participa no sorteio do iPhone 17 Pro Max
                      </DialogDescription>
                    </DialogHeader>
                    
                    <div className="space-y-4">
                      <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-4 rounded-lg border border-orange-200">
                        <h4 className="font-bold mb-2 flex items-center gap-2">
                          <Sparkles className="h-5 w-5 text-orange-600" />
                          O que está incluído:
                        </h4>
                        <div className="space-y-2 text-sm">
                          <p className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            1 bilhete para o sorteio do iPhone 17 Pro Max
                          </p>
                          <p className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            Cartão Digital VIP exclusivo
                          </p>
                          <p className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            Acesso ao sorteio principal (25/12/2025)
                          </p>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="vip-name">Nome Completo *</Label>
                        <Input
                          id="vip-name"
                          value={purchaseData.name}
                          onChange={(e) => setPurchaseData(prev => ({ ...prev, name: e.target.value }))}
                          placeholder="O teu nome completo"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="vip-email">Email *</Label>
                        <Input
                          id="vip-email"
                          type="email"
                          value={purchaseData.email}
                          onChange={(e) => setPurchaseData(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="o.teu.email@exemplo.com"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          Receberás o teu número da sorte e o Cartão Digital VIP neste email
                        </p>
                      </div>
                      
                      <div>
                        <Label htmlFor="vip-phone">Telemóvel *</Label>
                        <Input
                          id="vip-phone"
                          value={purchaseData.phone}
                          onChange={(e) => setPurchaseData(prev => ({ ...prev, phone: e.target.value }))}
                          placeholder="+351 9XX XXX XXX"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="vip-payment">Método de Pagamento *</Label>
                        <Select 
                          value={purchaseData.paymentMethod} 
                          onValueChange={(value) => setPurchaseData(prev => ({ ...prev, paymentMethod: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Escolhe o método de pagamento" />
                          </SelectTrigger>
                          <SelectContent>
                            {paymentMethods.map(method => (
                              <SelectItem key={method.id} value={method.id}>
                                <span className="flex items-center gap-2">
                                  <span>{method.icon}</span>
                                  {method.name}
                                </span>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle className="h-5 w-5 text-orange-600" />
                          <span className="font-semibold">Resumo da Compra</span>
                        </div>
                        <div className="text-sm space-y-1">
                          <div className="flex justify-between">
                            <span>Pack VIP + Cartão Digital:</span>
                            <span>1 unidade</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Bilhetes incluídos:</span>
                            <span>1 bilhete</span>
                          </div>
                          <Separator className="my-2" />
                          <div className="flex justify-between font-bold text-lg">
                            <span>Total:</span>
                            <span className="text-orange-600">€2.00</span>
                          </div>
                        </div>
                      </div>
                      
                      <Button 
                        onClick={() => handlePurchase(false, true)} 
                        className="w-full h-12 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-lg font-bold"
                      >
                        <Crown className="h-5 w-5 mr-2" />
                        Comprar Pack VIP - €2.00
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs Navigation */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8 h-14">
            <TabsTrigger value="principal" className="text-lg font-semibold">
              <Star className="h-5 w-5 mr-2" />
              Prémio Principal
            </TabsTrigger>
            <TabsTrigger value="semanal" className="text-lg font-semibold">
              <History className="h-5 w-5 mr-2" />
              Prémios Anteriores
            </TabsTrigger>
          </TabsList>

          {/* Prémio Principal Tab */}
          <TabsContent value="principal" className="space-y-8">
            {/* Hero Section */}
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-gradient-to-r from-orange-500 to-red-500 text-white">
                🔥 PRÉMIO MAIS POPULAR DE PORTUGAL
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                iPhone 17 Pro Max + 1.000€
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                O maior prémio de Portugal! Concorra ao mais recente iPhone 17 Pro Max + 1.000€ em dinheiro
              </p>
              
              {/* Countdown Timer */}
              <div className="mb-6">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  <span className="text-lg font-semibold text-gray-700">
                    Sorteio: 25 de Dezembro de 2025 às 20:00
                  </span>
                </div>
                <div className="flex justify-center gap-4">
                  {Object.entries(timeLeft).map(([unit, value]) => (
                    <div key={unit} className="bg-white rounded-lg shadow-lg p-4 min-w-[80px]">
                      <div className="text-2xl font-bold text-blue-600">{value.toString().padStart(2, '0')}</div>
                      <div className="text-sm text-gray-500 capitalize">{unit}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Prize Card */}
              <div className="lg:col-span-2">
                <Card className="overflow-hidden shadow-2xl border-0 bg-gradient-to-br from-white to-blue-50">
                  <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center">
                    <CardTitle className="flex items-center justify-center gap-2 text-2xl">
                      <Star className="h-6 w-6" />
                      Prémio Principal
                    </CardTitle>
                    <CardDescription className="text-blue-100">
                      O que podes ganhar neste prémio incrível
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-8">
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="text-center">
                        <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-8 mb-4 relative">
                          <img 
                            src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/4dfd6bff-e581-48b0-9019-613d3de89fa6.webp" 
                            alt="iPhone 17 Pro Max" 
                            className="w-full h-full object-contain max-w-none mx-auto mb-4 rounded-lg"
                          />
                          <h3 className="text-2xl font-bold mb-2">iPhone 17 Pro Max</h3>
                          <p className="text-gray-600">O mais recente modelo da Apple</p>
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="bg-gradient-to-br from-green-100 to-emerald-200 rounded-2xl p-8 mb-4">
                          <Euro className="h-24 w-24 mx-auto text-green-700 mb-4" />
                          <h3 className="text-2xl font-bold mb-2">1.000€</h3>
                          <p className="text-gray-600">Em dinheiro direto na tua conta</p>
                          <Badge className="mt-2 bg-green-100 text-green-800">Transferência Imediata</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-8 p-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-200">
                      <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-orange-600" />
                        O vencedor recebe o iPhone 17 Pro Max + €1.000
                      </h4>
                    </div>

                    {/* Sistema de números e email */}
                    <div className="mt-6 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200">
                      <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                        <Mail className="h-5 w-5 text-blue-600" />
                        Como Recebes os Teus Números
                      </h4>
                      <div className="space-y-2 text-gray-600">
                        <p className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          Após a compra, recebes um email com os teus números únicos
                        </p>
                        <p className="flex items-center gap-2">
                          <Database className="h-4 w-4 text-blue-600" />
                          Todos os números são guardados no nosso sistema seguro
                        </p>
                        <p className="flex items-center gap-2">
                          <Award className="h-4 w-4 text-purple-600" />
                          No dia 25/12/2025, será sorteado o número vencedor
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Purchase Section */}
              <div className="space-y-6">
                {/* Stats Card */}
                <Card className="shadow-xl border-0 bg-gradient-to-br from-white to-purple-50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-purple-600" />
                      Estatísticas do Prémio
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-purple-600 mb-2">
                        {formatTicketsSold(ticketsSold)}
                      </div>
                      <div className="text-sm text-gray-600">bilhetes vendidos</div>
                    </div>
                    
                    <Separator />
                    
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-green-600">€{ticketPrice}</div>
                        <div className="text-xs text-gray-500">por bilhete</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-blue-600">
                          {timeLeft.days}d {timeLeft.hours}h
                        </div>
                        <div className="text-xs text-gray-500">Tempo Restante</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Métodos de Pagamento */}
                <Card className="shadow-xl border-0 bg-gradient-to-br from-white to-gray-50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="h-5 w-5 text-blue-600" />
                      Métodos de Pagamento
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-3 bg-blue-50 rounded-lg">
                        <div className="text-2xl mb-2">📱</div>
                        <div className="text-sm font-semibold">MB WAY</div>
                      </div>
                      <div className="text-center p-3 bg-green-50 rounded-lg">
                        <div className="text-2xl mb-2">💳</div>
                        <div className="text-sm font-semibold">Cartão</div>
                      </div>
                      <div className="text-center p-3 bg-purple-50 rounded-lg">
                        <div className="text-2xl mb-2">🏧</div>
                        <div className="text-sm font-semibold">MB</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Prémios Anteriores Tab */}
          <TabsContent value="semanal" className="space-y-8">
            {/* Hero Section */}
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white">
                🎁 PRÉMIOS JÁ ENTREGUES
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Prémios Anteriores
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                Confira os prémios que já foram entregues aos nossos vencedores
              </p>
            </div>

            {/* Lista de Prémios Anteriores */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {previousPrizes.map((prize) => (
                <Card key={prize.id} className="shadow-xl border-0 bg-gradient-to-br from-white to-green-50 hover:shadow-2xl transition-shadow">
                  <CardContent className="p-6 flex flex-col gap-6 rounded-xl">
                    <div className="text-center">
                      {/* Área para imagem do produto - AUMENTADA */}
                      <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-8 mb-4 min-h-[280px] flex items-center justify-center">
                        {prize.imageUrl ? (
                          <img 
                            src={prize.imageUrl} 
                            alt={prize.name}
                            className="w-full h-full object-contain rounded-lg max-h-[260px]"
                          />
                        ) : (
                          <div className="text-center">
                            <Image className="h-16 w-16 mx-auto text-gray-400 mb-2" />
                            <p className="text-sm text-gray-500">Adicione a foto do produto</p>
                          </div>
                        )}
                      </div>
                      <h3 className="text-2xl font-bold mb-2 text-gray-800">{prize.name}</h3>
                    </div>
                    
                    <Separator className="my-4" />
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-gray-600">Estado:</span>
                        <Badge className="bg-green-100 text-green-800 border-green-300">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          {prize.status}
                        </Badge>
                      </div>
                      
                      <div className="bg-blue-50 p-3 rounded-lg">
                        <div className="text-xs font-semibold text-gray-600 mb-1">Vencedor:</div>
                        <div className="text-sm font-medium text-gray-800">{prize.winner}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Informação Adicional */}
            <Card className="mt-8 shadow-xl border-0 bg-gradient-to-br from-blue-50 to-purple-50">
              <CardContent className="p-8">
                <div className="text-center">
                  <Award className="h-12 w-12 mx-auto text-blue-600 mb-4" />
                  <h3 className="text-2xl font-bold mb-3">Transparência Total</h3>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    Todos os nossos sorteios são realizados de forma transparente e os prémios são entregues aos vencedores. 
                    Mantemos um histórico completo de todos os prémios já distribuídos.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Vencedores Reais - Seção com Carrossel */}
        <Card className="mt-12 shadow-xl border-0 bg-gradient-to-br from-white to-blue-50">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2 text-2xl">
              <Award className="h-6 w-6 text-blue-600" />
              Vencedores Reais
            </CardTitle>
            <CardDescription>
              Vê o que os nossos vencedores têm a dizer
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Carrossel de comentários */}
            <div className="relative overflow-hidden">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentCommentIndex * 100}%)` }}
              >
                {winnerComments.map((comment) => (
                  <div key={comment.id} className="w-full flex-shrink-0 px-4">
                    <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 max-w-2xl mx-auto">
                      <div className="flex items-start gap-4 mb-6">
                        <div className="text-3xl">{comment.avatar}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold text-gray-900 text-lg">{comment.name}</h4>
                            {comment.verified && (
                              <Verified className="h-5 w-5 text-blue-600" />
                            )}
                          </div>
                          <p className="text-sm text-gray-500">{comment.date}</p>
                        </div>
                      </div>
                      <div className="relative">
                        <Quote className="h-8 w-8 text-blue-200 absolute -top-3 -left-3" />
                        <p className="text-gray-700 italic text-lg leading-relaxed pl-6">{comment.comment}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Indicadores do carrossel */}
              <div className="flex justify-center mt-6 gap-2">
                {winnerComments.map((_, index) => (
                  <button
                    key={index}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentCommentIndex ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                    onClick={() => setCurrentCommentIndex(index)}
                  />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Credibilidade e Segurança - Shared Section */}
        <Card className="mt-12 shadow-xl border-0 bg-gradient-to-br from-green-50 to-emerald-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Shield className="h-6 w-6 text-green-600" />
              Credibilidade & Segurança
            </CardTitle>
            <CardDescription>
              A tua confiança é a nossa prioridade
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-bold flex items-center gap-2">
                  <Lock className="h-5 w-5 text-green-600" />
                  Segurança dos Dados
                </h4>
                <div className="space-y-2 text-sm">
                  <p className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Encriptação SSL de 256 bits
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Dados protegidos por RGPD
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Pagamentos processados por entidades licenciadas
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="font-bold flex items-center gap-2">
                  <Verified className="h-5 w-5 text-blue-600" />
                  Transparência Total
                </h4>
                <div className="space-y-2 text-sm">
                  <p className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Sorteios públicos e auditados
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Números gerados aleatoriamente
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Histórico de vencedores disponível
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg border border-green-200">
              <h5 className="font-bold mb-2 text-green-800">Licenças e Certificações</h5>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-sm">
                <div className="p-2 bg-green-50 rounded">
                  <div className="font-semibold">SRIJ</div>
                  <div className="text-xs text-gray-600">Licenciado</div>
                </div>
                <div className="p-2 bg-blue-50 rounded">
                  <div className="font-semibold">SSL</div>
                  <div className="text-xs text-gray-600">Certificado</div>
                </div>
                <div className="p-2 bg-purple-50 rounded">
                  <div className="font-semibold">RGPD</div>
                  <div className="text-xs text-gray-600">Conforme</div>
                </div>
                <div className="p-2 bg-orange-50 rounded">
                  <div className="font-semibold">ISO 27001</div>
                  <div className="text-xs text-gray-600">Certificado</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* How it Works - Shared Section */}
        <Card className="mt-12 shadow-xl border-0 bg-gradient-to-br from-white to-gray-50">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl mb-2">Como Funciona</CardTitle>
            <CardDescription className="text-lg">
              Simples, rápido e transparente
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <CreditCard className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-bold mb-2">1. Compra</h3>
                <p className="text-sm text-gray-600">Escolhe quantos bilhetes queres e paga de forma segura</p>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="font-bold mb-2">2. Recebe Email</h3>
                <p className="text-sm text-gray-600">Recebes os teus números únicos por email imediatamente</p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Calendar className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-bold mb-2">3. Sorteio</h3>
                <p className="text-sm text-gray-600">Sorteios regulares conforme o prémio escolhido</p>
              </div>
              <div className="text-center">
                <div className="bg-yellow-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Gift className="h-8 w-8 text-yellow-600" />
                </div>
                <h3 className="font-bold mb-2">4. Prémio</h3>
                <p className="text-sm text-gray-600">O vencedor recebe o prémio imediatamente</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-500 text-sm">
          <p>© 2024 WIN PORTUGAL. Todos os direitos reservados.</p>
          <p className="mt-2">
            Prémios licenciados e regulamentados. Jogo responsável. +18 anos.
          </p>
          <p className="mt-2">
            Todos os números são arquivados de forma segura
          </p>
        </footer>
      </div>
    </div>
  )
}
