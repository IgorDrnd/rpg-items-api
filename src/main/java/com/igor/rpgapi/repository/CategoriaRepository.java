package com.igor.rpgapi.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.igor.rpgapi.model.Categoria;

public interface CategoriaRepository extends JpaRepository<Categoria, Long> {
}
