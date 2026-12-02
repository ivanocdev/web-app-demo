import { useEffect, useState } from "react";
import { useMarcasStore } from "../../../../store/MarcasStore";
import { BaseCard } from "../../../cards/BaseCard";
import { ActionList } from "../../../cards/ActionList";
import { v } from "../../../../styles/variables";


export function CardMarcas() {
  const [showModal, setShowModal] = useState(false);
  const { dataMarcas, mostrarMarcas } = useMarcasStore();

  useEffect(() => {
    mostrarMarcas();
  }, [mostrarMarcas]);

  const handleAdd = () => {
    setShowModal(true);
  };

  const handleEdit = () => {
    // La edición de marcas se hace desde el catálogo; aquí solo se listan.

  };

  const buttonConfig = {
    icono: <v.iconoagregar />,
    titulo: "Agregar Marca",
    bgcolor: "#2196F3",
    funcion: handleAdd,
    width: "100%",
  };

  return (
    <>
      <BaseCard
        titulo="Marcas Registradas"
        buttonConfig={buttonConfig}
        loading={!dataMarcas}
      >
        {dataMarcas && <ActionList items={dataMarcas} onEdit={handleEdit} />}
      </BaseCard>

      {showModal && <AgregarMarca onClose={() => setShowModal(false)} />}
    </>
  );
}
