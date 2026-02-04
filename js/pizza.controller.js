angular.module("Pizzaria").controller("PizzariaController", function($scope){

    $scope.titulo = "Pizzaria da Turma DTA 2025 - 2026 (Melhor Pizza de Joinville)"
    
    $scope.pedidos = [
        {id:'123', mesa: 1, quantidade: 2, sabor: 'Calabresa',valor: '40.00'},
        {id:'456', mesa: 2, quantidade: 5, sabor: 'Peperoni',valor: '30.00'},
        {id:'789', mesa: 3, quantidade: 1, sabor: 'Portuguesa',valor: '20.00'},

    ];

    $scope.cadastrarPedido = function () {
        $scope.novoPedido.mesa =  Number($scope.novoPedido.mesa);
        $scope.novoPedido.quantidade = Number($scope.novoPedido.quantidade);

        /* EDITANDO: atualizara lista (não duplicar) */
        if ($scope.novoPedido.id){
            const index = $scope.pedidos.findIndex(p => p.id === $scope.novoPedido.id); //localiza o indice na lista que contem o id enviado
            if(index !== -1){ // se tiver indice altere o elemento desse indice
                $scope.pedido[index] = angular.copy($scope.novoPedido);
            }
        } else {
            /*NOVO: adiciona na lista*/
            let pedido = angular.copy($scope.novoPedido);
            pedido.id = Date.now();
            $scope.pedido.push(pedido);
        }
        $scope.novoPedido = {}

        let pedido = angular.copy($scope.novoPedido);
        pedido.id = Date.now();

        $scope.pedidos.push(pedido);
    }
    /* funcao para excluir */
    $scope.removerPedido = function (id) {
        if (!confirm('Deseja realmente excluir este pedido?Se sim, clique OK ')) {
        return;
    }
        angular.forEach($scope.pedidos, function(pedido,indice){
            if(pedido.id == id){
                $scope.pedidos.splice(indice, 1);
            }
        });
    }

 /*editar pedido*/
       $scope.editarPedido = function(pedido){
          $scope.novoPedido = angular.copy(pedido);
       }
 })