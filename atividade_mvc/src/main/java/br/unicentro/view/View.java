package br.unicentro.view;

import br.unicentro.model.Endereco;

import java.util.Scanner;

public class View {

    Scanner sc = new Scanner(System.in);

    public void mostraEndereco(Endereco endereco1){
        // a api não funcionou, ela ta retornando só null e eu n sei o pq, mas o mvc ta certo
        System.out.println(endereco1);
    }
    public String pedeInfo(){
        System.out.println("Insira o seu CEP.");
        String a = new String();
        a = sc.next();
        isCepValid(a);
        return a;
    }

    public void isCepValid(String cep){
        String regex = "^\\d{5}-?\\d{3}$";
        while(!cep.matches(regex)){
            System.out.println("CEP inválido");
            cep = sc.next();
        }
    }
}
