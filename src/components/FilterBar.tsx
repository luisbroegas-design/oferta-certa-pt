import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

interface FilterBarProps {
  onFilterChange: (filters: FilterValues) => void;
}

export interface FilterValues {
  montante?: number;
  prazo?: number;
  finalidade?: string;
}

export const FilterBar = ({ onFilterChange }: FilterBarProps) => {
  const [montante, setMontante] = useState<string>("");
  const [prazo, setPrazo] = useState<string>("");
  const [finalidade, setFinalidade] = useState<string>("");

  const handleSearch = () => {
    const filters: FilterValues = {};
    if (montante) filters.montante = parseFloat(montante);
    if (prazo) filters.prazo = parseInt(prazo);
    if (finalidade) filters.finalidade = finalidade;
    onFilterChange(filters);
  };

  return (
    <div className="bg-card rounded-2xl shadow-card p-6 space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <SlidersHorizontal className="w-5 h-5 text-primary" />
        <h3 className="font-bold text-lg">Filtrar ofertas</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="space-y-2">
          <Label htmlFor="montante">Montante (€)</Label>
          <Input
            id="montante"
            type="number"
            placeholder="Ex: 10000"
            value={montante}
            onChange={(e) => setMontante(e.target.value)}
            min="1000"
            step="1000"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="prazo">Prazo (meses)</Label>
          <Input
            id="prazo"
            type="number"
            placeholder="Ex: 60"
            value={prazo}
            onChange={(e) => setPrazo(e.target.value)}
            min="12"
            step="12"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="finalidade">Finalidade</Label>
          <Select value={finalidade} onValueChange={setFinalidade}>
            <SelectTrigger id="finalidade">
              <SelectValue placeholder="Selecione..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              <SelectItem value="Lar">Lar</SelectItem>
              <SelectItem value="Automóvel">Automóvel</SelectItem>
              <SelectItem value="Consolidação">Consolidação</SelectItem>
              <SelectItem value="Outros">Outros</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-end">
          <Button onClick={handleSearch} className="w-full">
            <Search className="w-4 h-4 mr-2" />
            Pesquisar
          </Button>
        </div>
      </div>
    </div>
  );
};
