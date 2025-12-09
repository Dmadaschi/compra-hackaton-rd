import { useState } from 'react';
import { ChevronLeft, X } from 'lucide-react';
import { UserInfoModal } from './components/UserInfoModal';
import React from 'react';

export default function App() {
  const [selectedPayment, setSelectedPayment] = useState('nupay');
  const [showUserModal, setShowUserModal] = useState(false);
  const [showOrderDetails, setShowOrderDetails] = useState(false);
  const [userInfo, setUserInfo] = useState({
    cpf: '',
    nome: '',
    telefone: ''
  });

  const handleSaveUserInfo = (data: { cpf: string; nome: string; telefone: string }) => {
    setUserInfo(data);
    setShowUserModal(false);
  };

  const hasUserInfo = userInfo.cpf && userInfo.nome && userInfo.telefone;

  const removeMask = (value: string) => {
    return value.replace(/\D/g, '');
  };

  const handleFinalizePurchase = async () => {
    if (!hasUserInfo) {
      setShowUserModal(true);
      return;
    }

    try {
      // Formatar dados removendo máscaras
      const payload = {
        cpf: removeMask(userInfo.cpf),
        nome: userInfo.nome,
        telefone: removeMask(userInfo.telefone),
        produto: 'Mounjaro Tirzepatida 2,5mg Solução Injetável 0,5ml + 4 Canetas Aplicadoras'
      };

      // Enviar dados para o webhook
      await fetch('https://vitat.app.n8n.cloud/webhook-test/payment-event', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
    } catch (error) {
      console.error('Erro ao enviar dados para o webhook:', error);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Mobile Container */}
      <div className="max-w-md mx-auto min-h-screen bg-white flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between px-4 py-4">
          <button className="p-2 -ml-2">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <span className="absolute left-1/2 -translate-x-1/2">Pagamento</span>
          <div className="w-6" /> {/* Spacer */}
        </header>

        {/* Progress Bar */}
        <div className="flex gap-3 px-4 mb-6">
          <div className="flex-1 h-1 bg-gray-900 rounded-full" />
          <div className="flex-1 h-1 bg-gray-900 rounded-full" />
        </div>

        {/* Content */}
        <div className="flex-1 px-4 pb-24">
          <h1 className="mb-6">Como deseja pagar?</h1>

          {/* Cupom Section */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6 flex items-center justify-between">
            <div>
              <div>Cupom de desconto</div>
              <div className="text-gray-500 text-sm">Tem cupom? Ative aqui!</div>
            </div>
            <button className="px-6 py-2 bg-white rounded-lg border border-gray-200">
              Inserir
            </button>
          </div>

          {/* User Info Button */}
          <button
            onClick={() => setShowUserModal(true)}
            className="w-full bg-purple-600 text-white rounded-lg p-4 mb-6 flex items-center justify-between hover:bg-purple-700 transition-colors"
          >
            <div className="text-left">
              {hasUserInfo ? (
                <>
                  <div>Dados cadastrados</div>
                  <div className="text-sm opacity-90">{userInfo.nome}</div>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-1">
                    <span>Adicionar seus dados</span>
                    <span className="text-red-300">*</span>
                  </div>
                  <div className="text-sm opacity-90">CPF, nome e telefone</div>
                </>
              )}
            </div>
            <div className="bg-white/20 rounded-full p-2">
              <span className="text-xl">+</span>
            </div>
          </button>

          {/* Payment Methods */}
          <div className="space-y-3">
            {/* Pix */}
            <button
              onClick={() => setSelectedPayment('pix')}
              className={`w-full border rounded-lg p-4 flex items-center justify-between transition-all ${
                selectedPayment === 'pix' ? 'border-purple-600' : 'border-gray-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 border-2 border-gray-900 rounded flex items-center justify-center">
                  <div className="w-3 h-3 border-2 border-gray-900 rotate-45" />
                </div>
                <span>Pix</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm bg-gray-100 px-3 py-1 rounded-full">
                  Aprovação imediata
                </span>
                <div className={`w-5 h-5 rounded-full border-2 ${
                  selectedPayment === 'pix' ? 'border-purple-600' : 'border-gray-300'
                }`}>
                  {selectedPayment === 'pix' && (
                    <div className="w-full h-full rounded-full bg-purple-600 scale-50" />
                  )}
                </div>
              </div>
            </button>

            {/* Apple Pay */}
            <button
              onClick={() => setSelectedPayment('applepay')}
              className={`w-full border rounded-lg p-4 flex items-center justify-between transition-all ${
                selectedPayment === 'applepay' ? 'border-purple-600' : 'border-gray-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-black rounded flex items-center justify-center text-white text-xs">
                  Pay
                </div>
                <span>Apple Pay</span>
              </div>
              <div className={`w-5 h-5 rounded-full border-2 ${
                selectedPayment === 'applepay' ? 'border-purple-600' : 'border-gray-300'
              }`}>
                {selectedPayment === 'applepay' && (
                  <div className="w-full h-full rounded-full bg-purple-600 scale-50" />
                )}
              </div>
            </button>

            {/* Cartão de Crédito */}
            <button
              onClick={() => setSelectedPayment('credito')}
              className={`w-full border rounded-lg p-4 flex items-center justify-between transition-all ${
                selectedPayment === 'credito' ? 'border-purple-600' : 'border-gray-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 border-2 border-gray-300 rounded flex items-center justify-center">
                  <div className="w-5 h-0.5 bg-gray-400" />
                </div>
                <span>Cartão de Crédito</span>
              </div>
              <div className={`w-5 h-5 rounded-full border-2 ${
                selectedPayment === 'credito' ? 'border-purple-600' : 'border-gray-300'
              }`}>
                {selectedPayment === 'credito' && (
                  <div className="w-full h-full rounded-full bg-purple-600 scale-50" />
                )}
              </div>
            </button>

            {/* Nupay */}
            <div>
              <button
                onClick={() => setSelectedPayment('nupay')}
                className={`w-full border rounded-t-lg p-4 flex items-center justify-between transition-all ${
                  selectedPayment === 'nupay' ? 'border-purple-600' : 'border-gray-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">nu</div>
                  <span>Nupay</span>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 ${
                  selectedPayment === 'nupay' ? 'border-purple-600' : 'border-gray-300'
                }`}>
                  {selectedPayment === 'nupay' && (
                    <div className="w-full h-full rounded-full bg-purple-600 scale-50" />
                  )}
                </div>
              </button>
              
              {selectedPayment === 'nupay' && (
                <div className="bg-purple-700 text-white p-6 rounded-b-lg">
                  <div className="text-3xl mb-2">NUPay</div>
                  <div className="text-sm opacity-90">Mais rápido, fácil e seguro</div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
          <div className="max-w-md mx-auto px-4 py-4">
            <div className="flex items-center justify-between mb-4">
              <span>Pedido</span>
              <button className="flex items-center gap-1" onClick={() => setShowOrderDetails(!showOrderDetails)}>
                <span>Detalhes</span>
                <span className={`text-sm transition-transform ${showOrderDetails ? 'rotate-180' : ''}`}>∨</span>
              </button>
            </div>
            
            {showOrderDetails && (
              <div className="mb-4 pb-4 border-b border-gray-200">
                <p className="text-sm text-gray-700">
                  Mounjaro Tirzepatida 2,5mg Solução Injetável 0,5ml + 4 Canetas Aplicadoras
                </p>
              </div>
            )}
            
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500 mb-1">Valor (com entrega)</div>
                <div className="text-2xl">R$ 1.406,75</div>
              </div>
              <button 
                onClick={handleFinalizePurchase}
                className="bg-teal-700 text-white px-8 py-3 rounded-full hover:bg-teal-800 transition-colors"
              >
                Finalizar Compra
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* User Info Modal */}
      {showUserModal && (
        <UserInfoModal
          initialData={userInfo}
          onClose={() => setShowUserModal(false)}
          onSave={handleSaveUserInfo}
        />
      )}
    </div>
  );
}