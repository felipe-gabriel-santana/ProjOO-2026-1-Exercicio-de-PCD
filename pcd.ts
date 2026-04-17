//Classe subject para PCDs
class Subject{
   private observers: Array<Observer> = [];

   public addObserver(observer: Observer){
       this.observers.push(observer)
   }

   public removeObserver(observer: Observer){
       var index: number = this.observers.indexOf(observer);
       if (index > -1) {
           this.observers.splice(index, 1);
       }
   }

   public notfyObservers(){
       for (const observer of this.observers) {
           observer.update(this);
       }   
   }


}

//interface observer para observadores
interface Observer{
 update(s: Subject):void;
}

class PCD extends Subject{
   private temperatura: number;
   private ph: number = 0;
   private umidadeRelativa: number;
   private pcdID: string

   constructor(nomePcd:string){
       super();
       this.pcdID = nomePcd;
       this.temperatura = 27.5;
       this.ph=5;
       this.umidadeRelativa = 80
   }

   public getPcdID():string{
       return this.pcdID;
   }

   public getTemperatura():number{
       return this.temperatura;
   }

   public getPh():number{
       return this.ph;
   }

   public getUmidadeRelativa():number{
       return this.umidadeRelativa;
   }

   public setTemperatura(temp:number):void{
       this.temperatura = temp;
       this.notfyObservers();
   }

   public setPh(ph:number):void{
       this.ph = ph;
       this.notfyObservers();
   }

   public setUmidadeRelativa(umidade:number):void{
       this.umidadeRelativa = umidade;
       this.notfyObservers();
   }
}


class SaoPaulo implements Observer{
   update(s: Subject):void{
       const temp = (s as PCD).getTemperatura();
       const ph = (s as PCD).getPh();
       const umidade = (s as PCD).getUmidadeRelativa();
       const nome = (s as PCD).getPcdID();
       console.log(`São Paulo:\nNomePCD: ${nome} \nTemperatura: ${temp}\nPH: ${ph}\nUmidade: ${umidade}`);
   }
}


class RioDeJaneiro implements Observer{
   update(s: Subject):void{
       const temp = (s as PCD).getTemperatura();
       const ph = (s as PCD).getPh();
       const umidade = (s as PCD).getUmidadeRelativa();
       const nome = (s as PCD).getPcdID();
       console.log(`Rio de Janeiro:\nNomePCD: ${nome} \nTemperatura: ${temp}\nPH: ${ph}\nUmidade: ${umidade}`);
   }
}


class PortoAlegre implements Observer{
   update(s: Subject):void{
       const temp = (s as PCD).getTemperatura();
       const ph = (s as PCD).getPh();
       const umidade = (s as PCD).getUmidadeRelativa();
       const nome = (s as PCD).getPcdID();
       console.log(`Porto Alegre:\nNomePCD: ${nome} \nTemperatura: ${temp}\nPH: ${ph}\nUmidade: ${umidade}`);
   }
}


class SaoJoseDosCampos implements Observer{
   update(s: Subject):void{
       const temp = (s as PCD).getTemperatura();
       const ph = (s as PCD).getPh();
       const umidade = (s as PCD).getUmidadeRelativa();
       const nome = (s as PCD).getPcdID();
       console.log(`São José dos Campos:\nNomePCD: ${nome} \nTemperatura: ${temp}\nPH: ${ph}\nUmidade: ${umidade}`);
   }
}

function main(){
   //instanciando observers
   const pcd1 = new PCD("PCD_1");
   const pcd2 = new PCD("PCD_2");
   const pcd3 = new PCD("PCD_3");
   const pcd4 = new PCD("PCD_4");
   const pcd5 = new PCD("PCD_5");
   const pcd6 = new PCD("PCD_6");

   //adicionando São Paulo como observador
   pcd1.addObserver(new SaoPaulo());
   pcd2.addObserver(new SaoPaulo());
   pcd3.addObserver(new SaoPaulo());

   //adicionando Rio de Janeiro como observador (observa os mesmos que São Paulo)
   pcd1.addObserver(new RioDeJaneiro());
   pcd2.addObserver(new RioDeJaneiro());
   pcd3.addObserver(new RioDeJaneiro());

   //adicionando Porto Alegre como observador (PCD1 também observado por São Pau)
   pcd1.addObserver(new PortoAlegre());
   pcd4.addObserver(new PortoAlegre());

   //adicionando São José dos Campos como observador (o único que observa PCD5)
   pcd5.addObserver(new SaoJoseDosCampos());

   //Deve Acionar o update em São Paulo, Rio de Janeiro e Porto Alegre
   console.log("---Atualizando PCD1---");
   pcd1.setTemperatura(23);
   pcd1.setPh(5);
   pcd1.setUmidadeRelativa(80);

   //Deve Acionar o update em São Paulo, Rio de Janeiro
   console.log("---Atualizando PCD2---");
   pcd2.setTemperatura(25.8);
   pcd2.setPh(8);
   pcd2.setUmidadeRelativa(70);

   //Deve Acionar o update em São Paulo, Rio de Janeiro
   console.log("---Atualizando PCD3---");
   pcd3.setTemperatura(20);
   pcd3.setPh(5);
   pcd3.setUmidadeRelativa(60);

   //Deve Acionar o update em Porto Alegre
   console.log("---Atualizando PCD4---");
   pcd4.setTemperatura(20);
   pcd4.setPh(5);
   pcd4.setUmidadeRelativa(60);

   //Deve Acionar o update em São José dos Campos
   console.log("---Atualizando PCD5---");
   pcd5.setTemperatura(20);
   pcd5.setPh(5);
   pcd5.setUmidadeRelativa(60);

   //Não deve acionar nenhum dos observers
   console.log("---Atualizando PCD6---");
   pcd6.setTemperatura(20);
   pcd6.setPh(5);
   pcd6.setUmidadeRelativa(60);
}

main();
