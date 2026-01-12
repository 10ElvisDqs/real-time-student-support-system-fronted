
import { client } from './lib/apollo-client';
import { PantallaPublica } from './components/PantallaPublica';
import { PanelAdmin } from './components/PanelAdmin';
import { ApolloProvider } from '@apollo/client/react';

function App() {
  return (
    <ApolloProvider client={client}>
      <div className="min-h-screen bg-slate-50 flex flex-col items-center py-10">
        <h1 className="text-3xl font-bold text-slate-800 mb-10">
          Sistema de Colas Real-Time 🚀
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-5xl px-4">
          
          {/* Columna Izquierda: Lo que ve el cliente */}
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold text-slate-600">Vista Estudiante (TV)</h2>
            <PantallaPublica />
          </div>

          {/* Columna Derecha: Lo que ve el empleado */}
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold text-slate-600">Vista Empleado (PC)</h2>
            <PanelAdmin />
          </div>

        </div>
      </div>
    </ApolloProvider>
  );
}

export default App;