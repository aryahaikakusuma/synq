import { useNavigate } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { Topbar } from '../components/Shell.jsx';
import { Button, EmptyState } from '../components/ui.jsx';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <>
      <Topbar title="Halaman tidak ditemukan" />
      <div className="page page-narrow">
        <EmptyState
          icon={Compass}
          title="Halaman ini tidak ada"
          action={
            <Button variant="primary" onClick={() => navigate('/')}>
              Ke beranda
            </Button>
          }
        >
          Tautannya mungkin salah ketik. Sesi dan bahan belajarmu tidak terpengaruh.
        </EmptyState>
      </div>
    </>
  );
}
