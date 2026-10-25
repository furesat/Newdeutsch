import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ActivityRings } from '@/components/ui/ActivityRings';
import More from '@/pages/More';

describe('iOS Cam tasarımı parçaları', () => {
  it('halkalar erişilebilir etiket taşır', () => {
    render(<ActivityRings values={{ review: 1, lesson: 0, speak: 0.5 }} label="Tekrar yüzde 100" />);
    expect(screen.getByRole('img', { name: 'Tekrar yüzde 100' })).toBeInTheDocument();
  });

  it('Daha fazla sayfası alt çubuğa sığmayan bölümlere bağlanır', () => {
    render(
      <MemoryRouter>
        <More />
      </MemoryRouter>,
    );
    for (const name of ['Müzik ile Almanca', 'Kelime Haznesi', 'Sözlük', 'Gramer Bankası', 'Profil', 'Ayarlar']) {
      expect(screen.getByRole('link', { name: new RegExp(name) })).toBeInTheDocument();
    }
  });
});
