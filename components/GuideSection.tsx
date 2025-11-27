import React from 'react';

const guideItems = [
  { color: 'bg-[#4A90E2]', name: 'Azul', items: 'Papel y Cartón', description: 'Cajas, periódicos, revistas, folletos.' },
  { color: 'bg-[#F7D154]', name: 'Amarillo', items: 'Plástico', description: 'Botellas PET, envases de limpieza, bolsas.' },
  { color: 'bg-[#45C966]', name: 'Verde', items: 'Vidrio', description: 'Botellas, frascos, conservas (sin tapa).' },
  { color: 'bg-[#A2A2A2]', name: 'Gris', items: 'Metal', description: 'Latas de bebidas, conservas, tapas metálicas.' },
  { color: 'bg-[#8D5524]', name: 'Café', items: 'Orgánico', description: 'Restos de frutas, verduras, cáscaras de huevo.' },
  { color: 'bg-[#E63946]', name: 'Rojo', items: 'No Reciclable', description: 'Pañales, servilletas sucias, cerámica.' },
];

const GuideSection: React.FC = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-center">Guía de Reciclaje</h2>
      <div className="space-y-4">
        {guideItems.map((item) => (
          <div key={item.name} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className={`w-14 h-14 ${item.color} rounded-full flex-shrink-0 flex items-center justify-center shadow-inner`}>
                <span className="text-white font-bold text-sm">{item.name}</span>
            </div>
            <div>
              <h3 className="font-bold text-lg text-heavy-metal">{item.items}</h3>
              <p className="text-sm text-gray-500">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GuideSection;