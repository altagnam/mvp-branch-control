package br.local.mvp.versao.api.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.local.mvp.versao.api.service.VersionService;

@RestController
@RequestMapping("/api")
public class VersionController {
	
	private final VersionService service;
	public VersionController(VersionService versionService) {
		this.service = versionService;
	}


    @GetMapping("/version")
    public String getVersion() {
        return service.getVersion();
    }
}
