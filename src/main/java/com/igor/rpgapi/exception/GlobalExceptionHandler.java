
package com.igor.rpgapi.exception;

import java.util.List;
import java.util.stream.Collectors;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.server.ResponseStatusException;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> tratarErroValidacao(
            MethodArgumentNotValidException ex) {

        List<String> mensagens = ex.getBindingResult()
                .getFieldErrors()
                .stream()
                .map(erro -> erro.getDefaultMessage())
                .collect(Collectors.toList());

        Map<String, Object> resposta = Map.of(
                "erro", "Erro de validação",
                "mensagens", mensagens,
                "status", 400
        );

        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(resposta);
    }

    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<Map<String, Object>> tratarErroRequisicao(
            ResponseStatusException ex) {

        int status = ex.getStatusCode().value();

        Map<String, Object> resposta = Map.of(
                "erro", "Erro na requisição",
                "mensagens", List.of(ex.getReason() != null
                        ? ex.getReason()
                        : "Não foi possível realizar a operação"),
                "status", status
        );

        return ResponseEntity.status(ex.getStatusCode()).body(resposta);
    }
}
