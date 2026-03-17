package br.unicentro.model;

public class Endereco {
    public String city;
    public String adress;
    public String district;
    public String state;
    public String code;

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getDistrict() {
        return district;
    }

    public void setDistrict(String district) {
        this.district = district;
    }

    public String getAdress() {
        return adress;
    }

    public void setAdress(String adress) {
        this.adress = adress;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String toString(){
        return "Cidade: " + getCity() + "\n" +
                "Estado: " + getState() + "\n" +
                "Endereco: " + getAdress() + "\n" +
                "Bairro: " + getDistrict() + "\n" +
                "CEP: " + getCode() + "\n";
    }
}
