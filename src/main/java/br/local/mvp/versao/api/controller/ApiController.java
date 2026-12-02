package br.local.mvp.versao.api.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class ApiController {
	
	
	public ApiController() {
		super();
	}
	
	
	@GetMapping("/version")
	public String getApiVersion() {
		return "1.0.0";
	}

}
