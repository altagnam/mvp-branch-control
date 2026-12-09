package br.local.mvp.versao.api.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

// correcao solicitada pelo cliente
@Service
public class VersionService {
	
    private String version;    
	public VersionService(@Value("${app.version:dev}") String version) {
		this.version = version;
	}
	
	
	/**
	 * Retorna a versão da aplicação.
	 * 
	 * @return A versão da aplicação.
	 */
	public String getVersion() {
		return "v" + this.version + "-hml";
	}

}
