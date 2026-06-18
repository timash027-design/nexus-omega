from context_surfaces.context_model import ContextField, ContextModel

classe Item(ContextModel) :
    __redis_key_template__ = "item:{id}"
    id : int = ContextField(description="ID de l'élément", is_key_component=True)
    titre : str = ContextField(description="Titre", index="texte")
    prix : float = ContextField(description="Prix", index="numérique", sortable=True)
