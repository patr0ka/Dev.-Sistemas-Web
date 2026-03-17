package br.unicentro.controller;

import br.unicentro.model.Endereco;
import br.unicentro.model.Model;
import br.unicentro.view.View;

public class Controller {
    View view = new View();
    Model model = new Model();

    public void run(){
        String cep = view.pedeInfo();
        Endereco endereco = model.UsaAPI(cep);
        view.mostraEndereco(endereco);
    }
}

