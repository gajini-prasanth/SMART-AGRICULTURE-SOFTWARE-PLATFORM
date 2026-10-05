package com.smartagri.repository;

import com.smartagri.entity.Article;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ArticleRepository extends JpaRepository<Article, Long> {
    List<Article> findByIsPublishedTrueOrderByCreatedAtDesc();
    List<Article> findByAuthorIdOrderByCreatedAtDesc(Long authorId);
    List<Article> findByTitleContainingIgnoreCaseOrCategoryContainingIgnoreCase(String title, String category);
}
