import { useEffect, useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { api, ApiError } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import type { Category, PaginatedResult, Service } from "@/lib/types";

export default function ServiciosPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryId, setCategoryId] = useState("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api
      .get<Category[]>("/api/categories", { auth: false })
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  // incrementarlo vuelve a ejecutar el efecto: sirve para recargar la lista después de editar/borrar
  const [reloadKey, setReloadKey] = useState(0);
  const reload = () => setReloadKey((k) => k + 1);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsLoading(true);
      const params = new URLSearchParams({ limit: "100" });
      if (search.trim()) params.set("search", search.trim());
      if (categoryId !== "all") params.set("category", categoryId);
      api
        .get<PaginatedResult<Service>>(
          `/api/services/admin/all?${params.toString()}`,
        )
        .then((res) => setServices(res.data))
        .finally(() => setIsLoading(false));
    }, 300);
    return () => clearTimeout(timeout);
  }, [search, categoryId, reloadKey]);

  const toggleStatus = async (service: Service) => {
    const next =
      service.availabilityStatus === "active" ? "inactive" : "active";
    try {
      await api.patch(`/api/services/${service._id}/status`, {
        availabilityStatus: next,
      });
      toast.success(
        next === "inactive"
          ? "Publicación desactivada"
          : "Publicación activada",
      );
      reload();
    } catch (err) {
      toast.error(
        err instanceof ApiError
          ? err.message
          : "No pudimos actualizar el estado",
      );
    }
  };

  const remove = async (service: Service) => {
    if (!confirm(`¿Eliminar "${service.name}"?`)) return;
    try {
      await api.delete(`/api/services/${service._id}`);
      toast.success("Publicación eliminada");
      reload();
    } catch (err) {
      toast.error(
        err instanceof ApiError
          ? err.message
          : "No pudimos eliminar la publicación",
      );
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8 gap-4">
        <h1 className="font-serif text-3xl tracking-tight">Publicaciones</h1>
        <Link to="/admin/servicios/nuevo">
          <Button className="rounded-full">
            <Plus className="w-4 h-4 mr-2" />
            Nueva publicación
          </Button>
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por nombre o descripción..."
          className="rounded-full h-11 max-w-sm"
        />
        <Select value={categoryId} onValueChange={setCategoryId}>
          <SelectTrigger className="h-11 rounded-full w-full sm:w-56 bg-card">
            <SelectValue placeholder="Categoría" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas las categorías</SelectItem>
            {categories.map((c) => (
              <SelectItem key={c._id} value={c._id}>
                {c.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <p className="text-muted-foreground">Cargando...</p>
      ) : services.length === 0 ? (
        <p className="text-muted-foreground">
          No se encontraron publicaciones.
        </p>
      ) : (
        <div className="rounded-3xl border border-border bg-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Categoría</TableHead>
                <TableHead>Precio</TableHead>
                <TableHead>Activo</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {services.map((service) => (
                <TableRow key={service._id}>
                  <TableCell className="font-medium">{service.name}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="rounded-full">
                      {service.category.name}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {service.price !== undefined ? (
                      <>
                        {formatPrice(service.price)}
                        <span className="text-muted-foreground text-xs"> /h</span>
                      </>
                    ) : (
                      "—"
                    )}
                  </TableCell>
                  <TableCell>
                    <Switch
                      checked={service.availabilityStatus === "active"}
                      onCheckedChange={() => toggleStatus(service)}
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <Link to={`/admin/servicios/${service._id}/editar`}>
                      <Button variant="ghost" size="icon">
                        <Pencil className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => remove(service)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
