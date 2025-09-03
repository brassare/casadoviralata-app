

const Adocao = () => {
  return (
    <section>
      <form>
        <h1>Cadastro Adocao Pet</h1>
        <div>
          <input type="nome"
            placeholder="nome do Pet" />
        </div>
        <div>
          <input type="raca"
            placeholder="raca do PET" />
        </div>
        <div>
          <input type="idade"
            placeholder="idade do Pet" />
        </div>
        <button>Cadastrar</button>
      </form>
    </section>
  )
}

export default Adocao
