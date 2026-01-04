import os
import requests
from typing import Dict, Any, Optional
import logging

logger = logging.getLogger(__name__)


async def fetch_github_data(username: str) -> Dict[str, Any]:
    """
    Fetch GitHub profile data and analyze repositories
    """
    try:
        headers = {}
        github_token = os.environ.get('GITHUB_TOKEN')
        if github_token:
            headers['Authorization'] = f'token {github_token}'
        
        user_url = f"https://api.github.com/users/{username}"
        repos_url = f"https://api.github.com/users/{username}/repos?per_page=100"
        
        user_response = requests.get(user_url, headers=headers)
        repos_response = requests.get(repos_url, headers=headers)
        
        if user_response.status_code != 200:
            raise Exception(f"GitHub API error: {user_response.status_code}")
        
        user_data = user_response.json()
        repos_data = repos_response.json() if repos_response.status_code == 200 else []
        
        languages = {}
        total_commits = 0
        frameworks = set()
        project_types = []
        
        for repo in repos_data:
            if repo.get('language'):
                lang = repo['language']
                languages[lang] = languages.get(lang, 0) + 1
            
            if repo.get('size', 0) > 100:
                project_types.append({
                    'name': repo['name'],
                    'language': repo.get('language', 'Unknown'),
                    'description': repo.get('description', ''),
                    'stars': repo.get('stargazers_count', 0),
                    'size': repo.get('size', 0)
                })
            
            repo_name = repo.get('name', '').lower()
            repo_desc = (repo.get('description') or '').lower()
            combined = f"{repo_name} {repo_desc}"
            
            framework_keywords = {
                'react': ['react', 'jsx'],
                'vue': ['vue', 'vuejs'],
                'angular': ['angular', '@angular'],
                'django': ['django'],
                'flask': ['flask'],
                'express': ['express', 'expressjs'],
                'node': ['node', 'nodejs'],
                'mongodb': ['mongo', 'mongodb'],
                'postgresql': ['postgres', 'postgresql'],
                'docker': ['docker', 'dockerfile'],
                'kubernetes': ['k8s', 'kubernetes'],
                'tensorflow': ['tensorflow', 'tf'],
                'pytorch': ['pytorch', 'torch'],
                'nextjs': ['next.js', 'nextjs'],
                'tailwind': ['tailwind', 'tailwindcss']
            }
            
            for framework, keywords in framework_keywords.items():
                if any(kw in combined for kw in keywords):
                    frameworks.add(framework)
        
        top_languages = sorted(languages.items(), key=lambda x: x[1], reverse=True)[:5]
        
        github_analysis = {
            'username': username,
            'public_repos': user_data.get('public_repos', 0),
            'followers': user_data.get('followers', 0),
            'following': user_data.get('following', 0),
            'bio': user_data.get('bio', ''),
            'languages': dict(top_languages),
            'frameworks': list(frameworks),
            'notable_projects': sorted(project_types, key=lambda x: x['stars'], reverse=True)[:5],
            'total_repos_analyzed': len(repos_data),
            'account_created': user_data.get('created_at', '')
        }
        
        return github_analysis
        
    except Exception as e:
        logger.error(f"Error fetching GitHub data: {str(e)}")
        return {
            'username': username,
            'error': str(e),
            'public_repos': 0,
            'languages': {},
            'frameworks': [],
            'notable_projects': []
        }
