package br.unicentro.model;

import br.unicentro.Util.http;
import com.google.gson.Gson;

public class Model {
    Gson gson = new Gson();

    public Endereco UsaAPI(String cep){

        String URI = "https://cdn.apicep.com/file/apicep/" + cep + ".json";
        String EnderecoJson = http.requisicao(URI);
        Endereco endereco = gson.fromJson(EnderecoJson, Endereco.class);
        return endereco;
    }
}
