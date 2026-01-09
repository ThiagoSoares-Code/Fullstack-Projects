package com.buscas;

import java.util.Scanner;

public class BuscaJava {

	public static void main(String[] args) {
		
		Scanner scan = new Scanner (System.in);
		
		System.out.println("Digite o  número do curso desejado: 1-HTML 2-Lógica 3-Vendas 4-Pacote Office");
		
		int escolha = scan.nextInt();
		
		switch(escolha) {
		
		case 1: System.out.println("HTML Linguagem de marcação utilizada para desenvolvimento de sites.");
		break;
		case 2: System.out.println("Lógica: Algoritimos utilizados para desenvolver programas de computador.");
		break;
		case 3: System.out.println("Vendas: Curso para aprender como desenvolver uma estrutura de vendas na internet.");
		break;
		case 4: System.out.println("Office: Softwares mais solicitados no mercado de trabalho.");
		break;
		default: System.out.println("Valor não encontrado em nosso sistema, por favor tente novamente.");
		break;
		}

	}

}
